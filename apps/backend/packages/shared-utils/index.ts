export function formatCurrency(n: number) {
  return '$' + (n || 0).toLocaleString()
}
