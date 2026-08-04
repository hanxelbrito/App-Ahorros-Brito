type ProgressColor = "primary" | "secondary" | "tertiary";

const trackColor: Record<ProgressColor, string> = {
  primary: "bg-primary-soft",
  secondary: "bg-secondary-soft",
  tertiary: "bg-cat-3-soft",
};

const fillColor: Record<ProgressColor, string> = {
  primary: "bg-primary",
  secondary: "bg-secondary",
  tertiary: "bg-cat-3",
};

interface ProgressBarProps {
  percent: number;
  color?: ProgressColor;
  size?: "md" | "sm";
}

export default function ProgressBar({ percent, color = "primary", size = "md" }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, percent));
  const height = size === "sm" ? "h-1.5" : "h-2.5";

  return (
    <div
      className={`w-full overflow-hidden rounded-full ${trackColor[color]} ${height}`}
      role="progressbar"
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={`h-full rounded-full ${fillColor[color]} transition-[width]`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
