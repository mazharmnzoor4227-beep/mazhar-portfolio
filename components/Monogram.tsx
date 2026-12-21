export default function Monogram({
  size = 32,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <span className={`ink-mono ${className}`} style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 64 64" width={size} height={size}>
        <circle className="ink-mono-pulse" cx="32" cy="32" r="28.5" />
        <circle className="ink-mono-ring" cx="32" cy="32" r="27" />
        <text className="ink-mono-letter" x="32" y="41.5" textAnchor="middle">
          m
        </text>
      </svg>
    </span>
  );
}
