interface PrimaryCtaProps {
  label: string;
  onClick?: () => void;
}

export default function PrimaryCta({ label, onClick }: PrimaryCtaProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-10 bg-gradient-to-t from-base via-base/95 to-transparent px-5 pb-[calc(env(safe-area-inset-bottom)+16px)] pt-6">
      <button
        type="button"
        onClick={onClick}
        className="w-full rounded-xl2 bg-primary py-4 font-body text-base font-semibold text-white shadow-soft transition-transform active:scale-[0.98]"
      >
        {label}
      </button>
    </div>
  );
}
