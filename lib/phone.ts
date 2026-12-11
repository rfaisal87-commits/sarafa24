// Accepts 03xx..., 3xx..., +92 3xx..., 0092 3xx... and returns 03XXXXXXXXX, or null if it is not a Pakistani mobile number.
export function normMobile(raw: string): string | null {
  let d = raw.replace(/\D/g, ""); if (d.startsWith("0092")) d = d.slice(4); else if (d.startsWith("92")) d = d.slice(2); else if (d.startsWith("0")) d = d.slice(1);
  return /^3\d{9}$/.test(d) ? `0${d}` : null;
}
