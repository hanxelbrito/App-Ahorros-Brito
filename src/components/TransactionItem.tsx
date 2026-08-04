import type { Transaction } from "../types";
import { formatCurrency } from "../lib/format";

const categoryStyles: Record<string, string> = {
  Comida: "bg-primary-soft text-primary",
  Transporte: "bg-secondary-soft text-secondary",
  Entretenimiento: "bg-cat-3-soft text-cat-3",
};

export default function TransactionItem({ merchant, amount, date, category }: Transaction) {
  const badgeStyle = categoryStyles[category] ?? "bg-card text-muted";

  return (
    <div className="flex items-center gap-3 rounded-xl2 bg-card px-4 py-3.5">
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-sm font-semibold ${badgeStyle}`}
        aria-hidden="true"
      >
        {category.charAt(0)}
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate font-body text-sm font-medium text-ink">{merchant}</p>
        <p className="font-body text-xs text-muted">
          {date} · {category}
        </p>
      </div>

      <p className="shrink-0 font-body font-tabular text-sm font-semibold text-ink">
        {formatCurrency(amount)}
      </p>
    </div>
  );
}
