type ProgressBarProps = {
  value: number;
  className?: string;
};

export function ProgressBar({ value, className }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));

  return (
    <div
      className={`h-2 w-full rounded-full bg-slate-200/80 ${className ?? ""}`}
    >
      <div
        className="h-full rounded-full bg-blue-600 transition-[width]"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}

