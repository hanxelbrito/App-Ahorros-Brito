import type { CategorySummaryItem } from "../types";
import ProgressBar from "./ProgressBar";
import { formatCurrency } from "../lib/format";

export default function CategoryRow({ name, amount, percentOfGoal, color }: CategorySummaryItem) {
  return (
    <div className="rounded-xl2 bg-card px-4 py-3.5">
      <div className="mb-2 flex items-center justify-between">
        <p className="font-body text-sm font-medium text-ink">{name}</p>
        <div className="flex items-center gap-2">
          <p className="font-body font-tabular text-sm font-semibold text-ink">
            {formatCurrency(amount)}
          </p>
          <span className="font-body text-xs text-muted">· {percentOfGoal}%</span>
        </div>
      </div>
      <ProgressBar percent={percentOfGoal} color={color} size="sm" />
    </div>
  );
}
