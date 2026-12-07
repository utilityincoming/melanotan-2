export function money(n: number): string {
  return `$${n.toFixed(2)}`;
}

export function doseCost(net: number, doses: number): string {
  return money(net / doses);
}

export function perMonth(costPerDose: number, dosesPerMonth: number): string {
  return money(costPerDose * dosesPerMonth);
}

export const estimatedPrice = (amount: number) => `estimated ${money(amount)}`;
