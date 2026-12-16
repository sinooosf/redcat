import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import HomePage from '../pages/HomePage.jsx';
import { mockMatchMedia } from './setup.js';

beforeEach(() => { sessionStorage.clear(); mockMatchMedia(() => false); });

describe('HomePage', () => {
  it('renders every section of the design', () => {
    mockMatchMedia((q) => q.includes('min-width: 900px'));
    render(<HomePage />);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    for (const name of ['Table Ordering', 'Home Ordering', 'Central Dashboard', 'Menu Control', 'Get in Touch', 'Before & After']) {
      expect(screen.getByText(name)).toBeInTheDocument();
    }
    for (const t of ['Scan. Order. Done.', /Order from\s*anywhere\./, /All orders\.\s*In one place\./, /Everything\s*you need\./, /From chaos\s*to control\./]) {
      expect(screen.getByRole('heading', { name: t })).toBeInTheDocument();
    }
    for (const f of ['Call Waiter', 'Chatbot', 'Edit Menu', 'Live Updates']) expect(screen.getByText(f)).toBeInTheDocument();
    expect(screen.getByText('© 2027 REDCAT. All rights reserved.')).toBeInTheDocument();
    expect(screen.getByRole('form', { name: /contact redcat/i })).toBeInTheDocument();
  });

  it('switches to the separate mobile composition below 900px', () => {
    mockMatchMedia(() => false);
    const { container } = render(<HomePage />);
    expect(container.querySelector('.comp--mobile')).toBeInTheDocument();
    expect(container.querySelector('.comp--desktop')).not.toBeInTheDocument();
    expect(screen.queryByText('Live Orders')).not.toBeInTheDocument(); // floating cards exist only in the desktop design
    expect(screen.getByText('Call Waiter')).toBeInTheDocument(); // but no section is removed on mobile
    expect(screen.getByRole('heading', { name: /From chaos/ })).toBeInTheDocument();
  });

  it('desktop layout has the floating hero cards', () => {
    mockMatchMedia((q) => q.includes('min-width: 900px'));
    const { container } = render(<HomePage />);
    expect(container.querySelector('.comp--desktop')).toBeInTheDocument();
    for (const t of ['Live Orders', 'Sales Reports', 'Menu Editor']) expect(screen.getByText(t)).toBeInTheDocument();
  });

  it('“Discover How” scrolls to the first content section', async () => {
    mockMatchMedia((q) => q.includes('min-width: 900px'));
    const spy = vi.fn();
    Element.prototype.scrollIntoView = spy;
    render(<HomePage />);
    await userEvent.click(screen.getByRole('button', { name: /discover how/i }));
    expect(spy).toHaveBeenCalled();
    expect(spy.mock.contexts[0].id).toBe('table-ordering');
  });

  it('shows the contact details in the footer instead of social icons', () => {
    render(<HomePage />);
    expect(screen.getByRole('link', { name: /instagram: redcat_3345/i })).toHaveAttribute('href', 'https://www.instagram.com/redcat_3345');
    expect(screen.getByRole('link', { name: /whatsapp: 0559250196/i })).toHaveAttribute('href', 'https://wa.me/213559250196');
    expect(screen.getByRole('link', { name: /email: sinooosf@gmail.com/i })).toHaveAttribute('href', 'mailto:sinooosf@gmail.com');
    expect(screen.queryByRole('link', { name: /youtube|discord/i })).not.toBeInTheDocument();
  });

  it('counts the visit once per browser session', () => {
    globalThis.fetch.mockClear();
    const { unmount } = render(<HomePage />);
    const pings = () => globalThis.fetch.mock.calls.filter(([url]) => url === '/api/visit');
    expect(pings()).toHaveLength(1);
    expect(pings()[0][1].method).toBe('POST');
    unmount();
    render(<HomePage />);
    expect(pings()).toHaveLength(1); // same session: not counted again
  });

  it('renders floating decoration that is hidden from screen readers', () => {
    const { container } = render(<HomePage />);
    const decor = container.querySelectorAll('img.decor-float, img.decor-drift');
    expect(decor.length).toBeGreaterThan(5);
    decor.forEach((img) => { expect(img).toHaveAttribute('alt', ''); expect(img.closest('[aria-hidden=true]')).toBeTruthy(); });
  });

  it('renders the guide line SVG with a path', () => {
    render(<HomePage />);
    const svg = screen.getByTestId('guide-line');
    expect(within(svg).getByTestId ? svg.querySelector('path') : null).toBeTruthy();
    expect(svg).toHaveAttribute('aria-hidden', 'true');
  });

  it('has alt text on every image except decorative ones', () => {
    const { container } = render(<HomePage />);
    container.querySelectorAll('img').forEach((img) => expect(img.hasAttribute('alt')).toBe(true));
  });
});
