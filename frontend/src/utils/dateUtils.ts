export function getLocalDateString(date: Date = new Date()): string {
  const year = String(date.getFullYear()).padStart(4, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function addDays(date: string, days: number): string {
  const [year, month, day] = date.split("-").map(Number);

  // Subtract 1 from month because dates are zero-indexed
  const result = new Date(year, month - 1, day);
  result.setDate(result.getDate() + days);

  return getLocalDateString(result);
}
