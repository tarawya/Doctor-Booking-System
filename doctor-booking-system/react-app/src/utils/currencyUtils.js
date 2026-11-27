/**
 * Currency Utility Helpers
 * Formats amounts in Indian Rupees (INR / ₹) using en-IN number grouping.
 */
const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatINR(amount) {
  const numeric = Number(amount);
  if (Number.isNaN(numeric)) return '₹0';
  return inrFormatter.format(numeric);
}
