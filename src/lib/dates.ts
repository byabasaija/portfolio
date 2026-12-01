export function longDate(date: string) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** "2025", or "2025–2026" when a project spans more than one year. */
export function yearRange({
  startDate,
  endDate,
}: {
  startDate?: string;
  endDate?: string;
}) {
  const start = startDate?.slice(0, 4);
  const end = endDate?.slice(0, 4);
  if (!start) return end ?? "";
  return end && end !== start ? `${start}–${end}` : start;
}
