const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2027-01-12" → "12 Jan 2027" */
export function formatDate(value: string | null | undefined): string {
  if (!value) return "—";
  const [y, m, d] = value.slice(0, 10).split("-").map(Number);
  if (!y || !m || !d) return value;
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

/** "2027-01-12" → "12 JAN" */
export function formatShortDate(value: string | null | undefined): string {
  if (!value) return "—";
  const [, m, d] = value.slice(0, 10).split("-").map(Number);
  return `${d} ${MONTHS[(m ?? 1) - 1].toUpperCase()}`;
}

/** Days from today until a YYYY-MM-DD date (negative if past). */
export function daysUntil(value: string | null | undefined): number | null {
  if (!value) return null;
  const [y, m, d] = value.slice(0, 10).split("-").map(Number);
  const target = Date.UTC(y, m - 1, d);
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((target - today) / 86_400_000);
}

export function formatInr(amount: number): string {
  if (amount === 0) return "Free";
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function formatRef(ref: number): string {
  return `CALL ${String(ref).padStart(4, "0")}`;
}

export function ageRange(min: number | null, max: number | null): string {
  if (min && max) return `${min}–${max} yrs`;
  if (min) return `${min}+ yrs`;
  if (max) return `Up to ${max}`;
  return "Any age";
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join("");
}

export function displayName(a: { name: string; stageName?: string | null }): string {
  return a.stageName?.trim() || a.name;
}
