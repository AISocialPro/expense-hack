export function toNum(v: unknown, fallback = 0): number {
  if (v == null) return fallback;
  try {
    if (typeof (v as any).toNumber === "function") return (v as any).toNumber();
  } catch {}
  const n = Number(String(v));
  return Number.isFinite(n) ? n : fallback;
}
export function fmt(n: unknown, digits = 2): string {
  const num = toNum(n);
  return num.toLocaleString(undefined, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}
