export function formatDate(date: string) {
  return new Intl.DateTimeFormat("ru-Ru", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
    timeZone: "Europe/Moscow",
  }).format(new Date(date));
}
