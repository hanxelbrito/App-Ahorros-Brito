import ProgressBar from "./ProgressBar";
import { formatCurrency } from "../lib/format";

interface GoalProgressProps {
  label: string;
  current: number;
  total: number;
  color: "primary" | "secondary";
}

export default function GoalProgress({ label, current, total, color }: GoalProgressProps) {
  const percent = (current / total) * 100;

  return (
    <div className="rounded-xl2 bg-card px-5 py-4">
      <div className="mb-2.5 flex items-baseline justify-between">
        <p className="font-body text-sm font-medium text-ink">{label}</p>
        <p className="font-body text-sm text-muted">
          <span className="font-tabular font-semibold text-ink">{formatCurrency(current)}</span>
          {" de "}
          <span className="font-tabular">{formatCurrency(total)}</span>
        </p>
      </div>
      <ProgressBar percent={percent} color={color} />
    </div>
  );
}
