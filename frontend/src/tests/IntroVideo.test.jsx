import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import IntroVideo from '../components/IntroVideo.jsx';
import App from '../App.jsx';
import { MemoryRouter } from 'react-router-dom';
import { mockMatchMedia } from './setup.js';

beforeEach(() => { sessionStorage.clear(); mockMatchMedia(() => false); });

describe('IntroVideo', () => {
  it('uses the desktop video on landscape/desktop screens', () => {
    mockMatchMedia(() => false);
    render(<IntroVideo onFinish={() => {}} />);
    const v = screen.getByTestId('intro-video');
    expect(v.getAttribute('src')).toBe('/videos/intro-desktop.mp4');
    expect(v.muted).toBe(true);
    expect(v).toHaveAttribute('playsinline');
  });

  it('uses the mobile video on phones / portrait screens', () => {
    mockMatchMedia((q) => q.includes('max-width: 767px'));
    render(<IntroVideo onFinish={() => {}} />);
    expect(screen.getByTestId('intro-video').getAttribute('src')).toBe('/videos/intro-mobile.mp4');
  });

  it('finishes (once) when the video ends', () => {
    const onFinish = vi.fn();
    render(<IntroVideo onFinish={onFinish} />);
    fireEvent.ended(screen.getByTestId('intro-video'));
    fireEvent.ended(screen.getByTestId('intro-video'));
    expect(onFinish).toHaveBeenCalledTimes(1);
  });

  it('can be skipped', async () => {
    const onFinish = vi.fn();
    render(<IntroVideo onFinish={onFinish} />);
    await userEvent.click(screen.getByRole('button', { name: /skip intro/i }));
    expect(onFinish).toHaveBeenCalledTimes(1);
  });

  it('never traps the visitor when autoplay is blocked', async () => {
    vi.spyOn(window.HTMLMediaElement.prototype, 'play').mockRejectedValue(new DOMException('blocked', 'NotAllowedError'));
    const onFinish = vi.fn();
    await act(async () => { render(<IntroVideo onFinish={onFinish} />); });
    expect(onFinish).toHaveBeenCalled();
  });

  it('finishes when the video fails to load', () => {
    const onFinish = vi.fn();
    render(<IntroVideo onFinish={onFinish} />);
    fireEvent.error(screen.getByTestId('intro-video'));
    expect(onFinish).toHaveBeenCalled();
  });
});

describe('App intro flow', () => {
  const renderApp = (path = '/') => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);

  it('plays the intro first, then shows the website, and remembers it for the visit', async () => {
    renderApp();
    expect(screen.getByTestId('intro')).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 1 })).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /skip intro/i }));
    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent(/Two Channels\.\s*One Kitchen\./);
    expect(sessionStorage.getItem('redcat:intro-seen')).toBe('1');
  });

  it('does not replay the intro once it has been seen', () => {
    sessionStorage.setItem('redcat:intro-seen', '1');
    renderApp();
    expect(screen.queryByTestId('intro')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });

  it('skips the intro with prefers-reduced-motion', () => {
    mockMatchMedia((q) => q.includes('prefers-reduced-motion'));
    renderApp();
    expect(screen.queryByTestId('intro')).not.toBeInTheDocument();
  });

  it('never shows the intro on /admin', () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: false, status: 401, json: () => Promise.resolve({}) });
    renderApp('/admin');
    expect(screen.queryByTestId('intro')).not.toBeInTheDocument();
  });
});
