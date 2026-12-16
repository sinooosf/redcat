import { Abs } from './Layout.jsx';

export default function Sparkle({ x, y, s }) {
  return (
    <Abs r={{ x, y, w: s, h: s }} aria-hidden="true" className="pointer-events-none">
      <svg viewBox="0 0 24 24" width="100%" height="100%">
        <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0Z" fill="#ee1b34" />
      </svg>
    </Abs>
  );
}
