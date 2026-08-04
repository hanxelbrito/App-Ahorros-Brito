import type { Account } from "../types";

interface AccountCardStackProps {
  account: Account;
  onAdd: () => void;
}

export default function AccountCardStack({ account, onAdd }: AccountCardStackProps) {
  return (
    <div className="relative px-5 pt-2">
      <div className="relative">
        {/* Ghost card: hints at the next card in the carousel */}
        <div
          className="absolute inset-x-4 -bottom-3 h-full rounded-xl3 bg-primary/15"
          aria-hidden="true"
        />

        {/* Selected card */}
        <div className="relative flex h-52 flex-col justify-between rounded-xl3 bg-primary p-6 text-white shadow-soft">
          <div className="flex items-start justify-between">
            <p className="font-body text-sm font-medium text-white/80">{account.name}</p>
            <span className="rounded-full bg-white/15 px-3 py-1 font-body text-xs font-medium text-white/90">
              {account.network}
            </span>
          </div>

          <p className="font-display font-tabular text-2xl font-semibold tracking-wide">
            {account.maskedNumber}
          </p>

          <div className="flex items-end justify-between">
            <div>
              <p className="font-body text-[11px] uppercase tracking-wide text-white/60">Titular</p>
              <p className="font-body text-sm font-medium">{account.holder}</p>
            </div>
            <div className="text-right">
              <p className="font-body text-[11px] uppercase tracking-wide text-white/60">Vence</p>
              <p className="font-body text-sm font-medium font-tabular">{account.expiry}</p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onAdd}
          aria-label="Agregar tarjeta o cuenta"
          className="absolute -bottom-5 -right-2 flex h-12 w-12 items-center justify-center rounded-full bg-ink text-white shadow-soft transition-transform active:scale-95"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
