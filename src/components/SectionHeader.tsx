interface SectionHeaderProps {
  title: string;
  actionLabel: string;
  onAction?: () => void;
}

export default function SectionHeader({ title, actionLabel, onAction }: SectionHeaderProps) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="font-display text-base font-semibold text-ink">{title}</h2>
      <button
        type="button"
        onClick={onAction}
        className="font-body text-sm font-medium text-primary active:opacity-70"
      >
        {actionLabel}
      </button>
    </div>
  );
}
