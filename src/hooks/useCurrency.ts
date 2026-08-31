import { create } from 'zustand'
import { Currency, EXCHANGE_RATES, CURRENCY_SYMBOLS, convertPrice } from '../utils/currency'

interface CurrencyState {
  currency: Currency
  setCurrency: (currency: Currency) => void
  formatPrice: (usdAmount: number) => string
}

export const useCurrencyStore = create<CurrencyState>((set, get) => ({
  currency: 'USD',

  setCurrency: (currency) => set({ currency }),

  formatPrice: (usdAmount) => {
    const currentCurrency = get().currency
    const convertedAmount = convertPrice(usdAmount, 'USD', currentCurrency)
    return `${CURRENCY_SYMBOLS[currentCurrency]}${convertedAmount.toFixed(2)}`
  },
}))

export const useCurrency = () => {
  const { currency, setCurrency, formatPrice } = useCurrencyStore()
  return { currency, setCurrency, formatPrice }
}
