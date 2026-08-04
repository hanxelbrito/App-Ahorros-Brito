interface MetricCardProps {
  label: string;
  value: string;
  tone?: "ink" | "secondary";
}

export default function MetricCard({ label, value, tone = "ink" }: MetricCardProps) {
  return (
    <div className="flex-1 rounded-xl2 bg-card px-5 py-4">
      <p className="font-body text-xs font-medium text-muted">{label}</p>
      <p
        className={`mt-1 font-display font-tabular text-2xl font-bold ${
          tone === "secondary" ? "text-secondary" : "text-ink"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
