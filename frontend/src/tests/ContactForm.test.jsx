import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ContactForm from '../components/ContactForm.jsx';
import { LayoutContext } from '../components/Layout.jsx';
import { desktop } from '../lib/layouts.js';

const renderForm = () => render(<LayoutContext.Provider value={desktop}><ContactForm /></LayoutContext.Provider>);
const jsonResponse = (status, body) => Promise.resolve({ ok: status < 400, status, json: () => Promise.resolve(body) });

async function fillValid(user) {
  await user.type(screen.getByLabelText('Your Name'), 'Sara Benali');
  await user.type(screen.getByLabelText('Restaurant Name'), 'Chez Sara');
  await user.type(screen.getByLabelText('Phone / WhatsApp'), '+212600123456');
  await user.type(screen.getByLabelText('Your Message'), 'We would love to try REDCAT.');
}

describe('ContactForm', () => {
  it('shows validation errors and does not call the API for an empty form', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch');
    const user = userEvent.setup();
    renderForm();
    await user.click(screen.getByRole('button', { name: /send message/i }));
    expect(await screen.findByText('Please enter your name.')).toBeInTheDocument();
    expect(screen.getByText(/at least 10 characters/i)).toBeInTheDocument();
    expect(screen.getByLabelText('Your Name')).toHaveAttribute('aria-invalid', 'true');
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('submits valid data to the API and shows a success message', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockReturnValue(jsonResponse(201, { ok: true }));
    const user = userEvent.setup();
    renderForm();
    await fillValid(user);
    await user.click(screen.getByRole('button', { name: /send message/i }));
    expect(await screen.findByText(/your message was sent/i)).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('/api/contact');
    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body)).toMatchObject({ name: 'Sara Benali', restaurant_name: 'Chez Sara', phone: '+212600123456' });
    expect(screen.getByLabelText('Your Name')).toHaveValue(''); // form is cleared
  });

  it('prevents duplicate submissions while a request is in flight', async () => {
    let resolve;
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockReturnValue(new Promise((r) => { resolve = r; }));
    const user = userEvent.setup();
    renderForm();
    await fillValid(user);
    const button = screen.getByRole('button', { name: /send message/i });
    await user.click(button);
    expect(screen.getByRole('button', { name: /sending/i })).toBeDisabled();
    await user.click(screen.getByRole('button', { name: /sending/i }));
    await user.keyboard('{Enter}');
    expect(fetchMock).toHaveBeenCalledTimes(1);
    resolve({ ok: true, status: 201, json: () => Promise.resolve({ ok: true }) });
    await waitFor(() => expect(screen.getByText(/your message was sent/i)).toBeInTheDocument());
  });

  it('shows a server error and keeps what the user typed', async () => {
    vi.spyOn(globalThis, 'fetch').mockReturnValue(jsonResponse(500, { error: { message: 'Something went wrong on our side. Please try again.' } }));
    const user = userEvent.setup();
    renderForm();
    await fillValid(user);
    await user.click(screen.getByRole('button', { name: /send message/i }));
    expect(await screen.findByRole('alert')).toHaveTextContent(/something went wrong/i);
    expect(screen.getByLabelText('Restaurant Name')).toHaveValue('Chez Sara');
    expect(screen.getByRole('button', { name: /send message/i })).toBeEnabled(); // can retry
  });

  it('maps field errors returned by the server', async () => {
    vi.spyOn(globalThis, 'fetch').mockReturnValue(jsonResponse(422, { error: { message: 'Please check the highlighted fields.', fields: { phone: 'Server says bad phone' } } }));
    const user = userEvent.setup();
    renderForm();
    await fillValid(user);
    await user.click(screen.getByRole('button', { name: /send message/i }));
    expect(await screen.findByText('Server says bad phone')).toBeInTheDocument();
  });

  it('handles a network failure', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'));
    const user = userEvent.setup();
    renderForm();
    await fillValid(user);
    await user.click(screen.getByRole('button', { name: /send message/i }));
    expect(await screen.findByText(/could not reach the server/i)).toBeInTheDocument();
  });
});
