import React from 'react'
import { useCurrency } from '../hooks/useCurrency'
import '../styles/currency-selector.css'

export default function CurrencySelector() {
  const { currency, setCurrency } = useCurrency()

  return (
    <div className="currency-selector">
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value as any)}
        className="currency-select"
      >
        <option value="USD">USD ($)</option>
        <option value="INR">INR (₹)</option>
        <option value="GBP">GBP (£)</option>
      </select>
    </div>
  )
}
