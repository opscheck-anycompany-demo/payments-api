// Ledger helpers. Amounts are integer cents.
export function balance(entries) {
  return entries.reduce((sum, e) => sum + (e.type === "credit" ? e.cents : -e.cents), 0);
}

export function formatCents(cents) {
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(cents);
  return `${sign}${Math.floor(abs / 100)}.${String(abs % 100).padStart(2, "0")}`;
}
