export type Currency = 'USD' | 'INR' | 'GBP'

export const EXCHANGE_RATES: Record<Currency, number> = {
  USD: 1,
  INR: 83.5, // Example rate
  GBP: 0.78, // Example rate
}

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  USD: '$',
  INR: '₹',
  GBP: '£',
}

export function convertPrice(amount: number, from: Currency, to: Currency): number {
  const amountInUSD = amount / EXCHANGE_RATES[from]
  return amountInUSD * EXCHANGE_RATES[to]
}

export function formatCurrency(amount: number, currency: Currency): string {
  const convertedAmount = amount // Assuming input is always in USD for simplicity of state management,
  // but the hook will handle the conversion based on current currency.
  // Actually, it's better if the store keeps the "base" price in USD.

  return `${CURRENCY_SYMBOLS[currency]}${convertedAmount.toFixed(2)}`
}
