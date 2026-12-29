interface SoundWaveProps {
  bars?: number;
  className?: string;
  colorClass?: string;
  heightClass?: string;
}

const HEIGHT_PATTERN = [
  0.28, 0.56, 0.38, 0.82, 0.45, 0.96, 0.62, 0.4, 0.88, 0.52,
  0.34, 0.78, 1.0, 0.64, 0.44, 0.72, 0.36, 0.9, 0.5, 0.3,
  0.68, 0.46, 0.84, 0.58,
];

export function SoundWave({
  bars = 18,
  className = '',
  colorClass = 'bg-white/75',
  heightClass = 'h-10',
}: SoundWaveProps) {
  return (
    <div
      className={`inline-flex items-center gap-[3px] ${heightClass} ${className}`}
      aria-hidden="true"
    >
      {Array.from({ length: bars }).map((_, idx) => {
        const baseHeight = HEIGHT_PATTERN[idx % HEIGHT_PATTERN.length];
        return (
          <span
            key={idx}
            className={`bc-wave-bar block w-[2px] rounded-full ${colorClass}`}
            style={{
              height: `${Math.round(baseHeight * 100)}%`,
              animationDelay: `${(idx * 0.11).toFixed(2)}s`,
              animationDuration: `${(1.35 + (idx % 5) * 0.18).toFixed(2)}s`,
            }}
          />
        );
      })}
    </div>
  );
}
