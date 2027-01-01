import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import HomePage from '../pages/HomePage.jsx';
import Offers from '../sections/Offers.jsx';
import Video from '../sections/Video.jsx';
import { Reviews } from '../sections/Founding.jsx';
import { ASK_ME } from '../content.js';

beforeEach(() => sessionStorage.clear());

describe('HomePage', () => {
  it('shows the headline and never shows a missing value to visitors', () => {
    const { container } = render(<HomePage />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Two channels.One kitchen.');
    expect(container).not.toHaveTextContent(ASK_ME);
    expect(screen.queryByText('How long does setup take?')).not.toBeInTheDocument();
  });

  it('does not mention the printed kitchen ticket, which is not offered', () => {
    const { container } = render(<HomePage />);
    expect(container.textContent).not.toMatch(/printed (kitchen )?ticket/i);
  });

  it('counts one anonymous visit per session', () => {
    const spy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true });
    render(<HomePage />).unmount();
    render(<HomePage />);
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('every in-page link points to a section that exists', () => {
    const { container } = render(<HomePage />);
    container.querySelectorAll('a[href^="#"]').forEach((a) => expect(container.querySelector(a.getAttribute('href'))).not.toBeNull());
  });

  it('opens and closes the mobile menu', async () => {
    const user = userEvent.setup();
    render(<HomePage />);
    await user.click(screen.getByRole('button', { name: 'Open menu' }));
    await user.click(within(screen.getByRole('navigation', { name: 'Mobile' })).getByText('Offers'));
    expect(screen.queryByRole('navigation', { name: 'Mobile' })).not.toBeInTheDocument();
  });
});

describe('mini demo', () => {
  it('sends a dish to the kitchen as Table 4, then follows its status', async () => {
    const user = userEvent.setup();
    render(<HomePage />);
    const kitchen = screen.getByRole('list', { name: 'Kitchen screen' });
    expect(kitchen).toHaveTextContent('Your order will land here');
    await user.click(screen.getByRole('button', { name: 'Order Smash burger' }));
    expect(kitchen).toHaveTextContent('Table 4Smash burgerNew');
    await user.click(within(kitchen).getByRole('button', { name: 'Start cooking' }));
    expect(screen.getByText('Your order is being prepared')).toBeInTheDocument();
    await user.click(within(kitchen).getByRole('button', { name: 'Almost ready' }));
    expect(screen.getByText('Your order is almost ready')).toBeInTheDocument();
    await user.click(within(kitchen).getByRole('button', { name: 'Done' }));
    expect(kitchen).toHaveTextContent('Your order will land here');
  });
});

describe('feature cards', () => {
  it('shows all 8 cards, and the phone shows the one that is tapped', async () => {
    const user = userEvent.setup();
    const { container } = render(<HomePage />);
    const section = container.querySelector('#features');
    expect(section.querySelectorAll('.app-card')).toHaveLength(8);
    await user.click(within(section).getByRole('button', { name: /^Table status/ }));
    expect(within(section).getByText('Out of service')).toBeInTheDocument();
    expect(within(section).getByRole('button', { name: /^Table status/ })).toHaveAttribute('aria-pressed', 'true');
  });
});

describe('free demo form', () => {
  it('explains what is missing and does not open WhatsApp', async () => {
    const open = vi.spyOn(window, 'open').mockReturnValue({});
    const user = userEvent.setup();
    render(<HomePage />);
    await user.click(screen.getByRole('button', { name: 'Send on WhatsApp' }));
    expect(screen.getByText('Write your restaurant’s name.')).toBeInTheDocument();
    expect(screen.getByLabelText('Restaurant name')).toHaveFocus();
    expect(open).not.toHaveBeenCalled();
  });

  it('opens WhatsApp to the Redcat number with the message written', async () => {
    const open = vi.spyOn(window, 'open').mockReturnValue({});
    const user = userEvent.setup();
    render(<HomePage />);
    await user.type(screen.getByLabelText('Restaurant name'), 'Chez Nous & Co');
    await user.type(screen.getByLabelText('City'), 'Dubai');
    await user.type(screen.getByLabelText('WhatsApp number'), '+971 50 000 0000');
    await user.click(screen.getByRole('button', { name: 'Send on WhatsApp' }));
    const url = new URL(open.mock.calls[0][0]);
    expect(url.origin + url.pathname).toBe('https://wa.me/213559250196');
    const text = url.searchParams.get('text');
    ['Chez Nous & Co', 'Dubai', '+971 50 000 0000', 'my menu and my logo'].forEach((x) => expect(text).toContain(x));
  });
});

describe('offers, video and reviews', () => {
  it('shows "Get a quote" when prices are empty', () => {
    render(<Offers />);
    expect(screen.getAllByRole('link', { name: 'Get a quote' })).toHaveLength(6);
  });

  it('switches between USD and DZD when prices are set', async () => {
    const user = userEvent.setup();
    render(<Offers table={{ dineIn: { USD: { setup: 100, monthly: 0 }, DZD: { setup: 15000, monthly: null } } }} />);
    expect(screen.getByText('$100')).toBeInTheDocument();
    expect(screen.getByText('$0')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'DZD' }));
    expect(screen.getByText('15,000 DZD')).toBeInTheDocument();
  });

  it('shows a placeholder without a video, and loads a video only after play', async () => {
    const user = userEvent.setup();
    const { container, rerender } = render(<Video />);
    expect(screen.getByText('The video is coming soon')).toBeInTheDocument();
    rerender(<Video source={{ src: '/demo.mp4', poster: null, captions: '/demo.vtt' }} />);
    expect(container.querySelector('video')).toBeNull();
    await user.click(screen.getByRole('button', { name: 'Play the video' }));
    expect(container.querySelector('video track[kind=captions]')).not.toBeNull();
  });

  it('keeps reviews hidden until there are real ones', () => {
    const { container, rerender } = render(<Reviews />);
    expect(container).toBeEmptyDOMElement();
    rerender(<Reviews items={[{ quote: 'Test quote', name: 'Test', restaurant: 'Test' }]} />);
    expect(screen.getByText('Test quote')).toBeInTheDocument();
  });
});
