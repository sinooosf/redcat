import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import HomePage from '../pages/HomePage.jsx';
import Pricing from '../sections/Pricing.jsx';
import t, { ASK_ME } from '../content.js';

beforeEach(() => {
  sessionStorage.clear();
  HTMLDialogElement.prototype.showModal = function showModal() { this.open = true; };
  HTMLDialogElement.prototype.close = function close() { this.open = false; };
});
const openDemo = async (user) => {
  await user.click(screen.getAllByRole('button', { name: 'Get a free demo' })[0]);
  return screen.getByRole('dialog');
};

describe('HomePage', () => {
  it('shows the headline and never shows a missing value to visitors', () => {
    const { container } = render(<HomePage />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Your restaurant.One smarter system.');
    expect(container).not.toHaveTextContent(ASK_ME);
    expect(screen.queryByText('How long does setup take?')).not.toBeInTheDocument();
  });

  it('keeps the example dashboard numbers consistent', () => {
    const n = (v) => Number(v.replace(/[^\d.]/g, ''));
    const [total, dineIn, delivery] = t.kitchen.stats.map((s) => n(s.value));
    expect(dineIn + delivery).toBe(total);
    const [sales, orders, average] = t.analytics.stats.map((s) => n(s.value));
    expect(average).toBeCloseTo(sales / orders, 2);
  });

  it('every in-page link points to a section that exists', () => {
    const { container } = render(<HomePage />);
    const links = [...container.querySelectorAll('a[href^="#"]')];
    expect(links.length).toBeGreaterThan(8);
    links.forEach((a) => expect(container.querySelector(a.getAttribute('href'))).not.toBeNull());
  });

  it('links to the right email, WhatsApp and Instagram', () => {
    render(<HomePage />);
    const footer = within(screen.getByRole('contentinfo'));
    expect(footer.getByRole('link', { name: 'Email' })).toHaveAttribute('href', 'mailto:sinooosf@gmail.com');
    expect(footer.getByRole('link', { name: 'WhatsApp' }).href).toContain('https://wa.me/213559250196');
    expect(footer.getByRole('link', { name: 'Instagram' })).toHaveAttribute('href', 'https://www.instagram.com/redcat_3345');
  });

  it('counts one anonymous visit per session', () => {
    const spy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true });
    render(<HomePage />).unmount();
    render(<HomePage />);
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('opens and closes the mobile menu', async () => {
    const user = userEvent.setup();
    render(<HomePage />);
    await user.click(screen.getByRole('button', { name: 'Open menu' }));
    await user.click(within(screen.getByRole('navigation', { name: 'Mobile' })).getByText('Pricing'));
    expect(screen.queryByRole('navigation', { name: 'Mobile' })).not.toBeInTheDocument();
  });
});

describe('free demo window', () => {
  it('opens from the button, explains what is missing, and closes', async () => {
    const open = vi.spyOn(window, 'open').mockReturnValue({});
    const user = userEvent.setup();
    render(<HomePage />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    const dialog = within(await openDemo(user));
    await user.click(dialog.getByRole('button', { name: 'Send on WhatsApp' }));
    expect(dialog.getByText('Write your restaurant’s name.')).toBeInTheDocument();
    expect(open).not.toHaveBeenCalled();
    await user.click(dialog.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('opens WhatsApp to the Redcat number with the message written', async () => {
    const open = vi.spyOn(window, 'open').mockReturnValue({});
    const user = userEvent.setup();
    render(<HomePage />);
    const dialog = within(await openDemo(user));
    await user.type(dialog.getByLabelText('Restaurant name'), 'Chez Nous & Co');
    await user.type(dialog.getByLabelText('City'), 'Dubai');
    await user.type(dialog.getByLabelText('WhatsApp number'), '+971 50 000 0000');
    await user.click(dialog.getByRole('button', { name: 'Send on WhatsApp' }));
    const url = new URL(open.mock.calls[0][0]);
    expect(url.origin + url.pathname).toBe('https://wa.me/213559250196');
    ['Chez Nous & Co', 'Dubai', '+971 50 000 0000'].forEach((x) => expect(url.searchParams.get('text')).toContain(x));
  });
});

describe('pricing', () => {
  it('shows no invented price, and asks for the quote in the chosen currency', async () => {
    const user = userEvent.setup();
    const { container } = render(<Pricing />);
    expect(container.textContent).not.toMatch(/\d/);
    await user.click(screen.getByRole('button', { name: 'DZD' }));
    screen.getAllByRole('link', { name: 'Get a quote' }).forEach((a) => expect(new URL(a.href).searchParams.get('text')).toContain('DZD'));
  });

  it('switches real prices between USD and DZD', async () => {
    const user = userEvent.setup();
    render(<Pricing table={{ dineIn: { USD: { setup: 100, monthly: null }, DZD: { setup: 15000, monthly: null } } }} />);
    expect(screen.getByText('$100')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'DZD' }));
    expect(screen.getByText('15,000 DZD')).toBeInTheDocument();
  });
});
