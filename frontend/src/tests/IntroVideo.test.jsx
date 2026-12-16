import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, act, waitFor } from '@testing-library/react';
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

  it('has no skip button and plays with its sound when the browser allows it', async () => {
    const play = vi.spyOn(window.HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);
    await act(async () => { render(<IntroVideo onFinish={() => {}} />); });
    expect(screen.queryByRole('button', { name: /skip/i })).not.toBeInTheDocument();
    expect(play).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('intro-video').muted).toBe(false);
    expect(screen.queryByTestId('sound-hint')).not.toBeInTheDocument();
  });

  it('falls back to muted playback when sound autoplay is blocked, then turns sound on at the first tap', async () => {
    const play = vi.spyOn(window.HTMLMediaElement.prototype, 'play')
      .mockRejectedValueOnce(new DOMException('blocked', 'NotAllowedError'))
      .mockResolvedValue(undefined);
    const onFinish = vi.fn();
    await act(async () => { render(<IntroVideo onFinish={onFinish} />); });
    const video = screen.getByTestId('intro-video');
    expect(onFinish).not.toHaveBeenCalled(); // keeps playing, silently
    expect(video.muted).toBe(true);
    expect(screen.getByTestId('sound-hint')).toBeInTheDocument();
    await act(async () => { window.dispatchEvent(new Event('pointerdown')); });
    expect(video.muted).toBe(false);
    expect(screen.queryByTestId('sound-hint')).not.toBeInTheDocument();
    expect(play).toHaveBeenCalledTimes(3);
  });

  it('never traps the visitor when the video cannot play at all', async () => {
    vi.spyOn(window.HTMLMediaElement.prototype, 'play').mockRejectedValue(new DOMException('blocked', 'NotAllowedError'));
    const onFinish = vi.fn();
    await act(async () => { render(<IntroVideo onFinish={onFinish} />); });
    expect(onFinish).toHaveBeenCalledTimes(1);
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

  it('plays the intro on top, with the site already rendered underneath, then fades away when the video ends', async () => {
    renderApp();
    expect(screen.getByTestId('intro')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument(); // ready, so nothing "pops in" later
    fireEvent.ended(screen.getByTestId('intro-video'));
    await waitFor(() => expect(screen.queryByTestId('intro')).not.toBeInTheDocument(), { timeout: 4000 });
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Two Channels\.\s*One Kitchen\./);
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
