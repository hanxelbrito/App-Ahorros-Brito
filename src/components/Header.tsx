import { formatTodayLong } from "../lib/format";

interface HeaderProps {
  initials: string;
  hasNotifications?: boolean;
}

export default function Header({ initials, hasNotifications = true }: HeaderProps) {
  const today = formatTodayLong(new Date());

  return (
    <header className="flex items-center justify-between px-5 pt-6">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-soft font-display text-sm font-semibold text-primary">
        {initials}
      </div>

      <p className="font-body text-sm font-medium text-muted">{today}</p>

      <button
        type="button"
        aria-label="Notificaciones"
        className="relative flex h-11 w-11 items-center justify-center rounded-full bg-card text-ink transition-colors active:bg-primary-soft"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3a5 5 0 0 0-5 5v2.7c0 .5-.15 1-.44 1.4L5 14.5c-.6.8-.03 2 .97 2h12.06c1 0 1.57-1.2.97-2l-1.56-2.4a2.5 2.5 0 0 1-.44-1.4V8a5 5 0 0 0-5-5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M10 19a2 2 0 0 0 4 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        {hasNotifications && (
          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-secondary" />
        )}
      </button>
    </header>
  );
}
