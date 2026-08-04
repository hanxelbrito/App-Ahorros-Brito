export function formatCurrency(amount: number): string {
  const sign = amount < 0 ? "-" : "";
  const value = Math.abs(amount).toLocaleString("es-DO", {
    maximumFractionDigits: 0,
  });
  return `${sign}$${value}`;
}

export function getInitials(fullName: string): string {
  return fullName
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0]?.toUpperCase())
    .join("")
    .slice(0, 2);
}

export function formatTodayLong(date: Date): string {
  const formatted = new Intl.DateTimeFormat("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}
