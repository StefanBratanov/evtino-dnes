const euroFormat = new Intl.NumberFormat('bg-BG', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export const euro = value => (value == null ? '' : `${euroFormat.format(value)} €`)

const dateFormat = new Intl.DateTimeFormat('bg-BG', { day: 'numeric', month: 'long' })

/** "25 декември" for "2026-12-25". */
export function day(isoDate) {
  if (!isoDate) {
    return ''
  }
  const [year, month, date] = isoDate.split('-').map(Number)
  return dateFormat.format(new Date(year, month - 1, date))
}

/** Names reported in capitals ("ОРИЗ БИСЕРЕН 1КГ") read better in sentence case. */
export function productName(name) {
  const text = (name ?? '').replace(/^[\s*#.,;:!-]+/, '').trim()
  const letters = text.match(/\p{L}/gu) ?? []
  const capitals = letters.filter(letter => letter !== letter.toLowerCase()).length
  if (letters.length === 0 || capitals / letters.length < 0.6) {
    return text
  }
  const lower = text.toLowerCase()
  return lower.charAt(0).toUpperCase() + lower.slice(1)
}

/** The percent saved when the promotional price is lower. */
export function percentOff(price, oldPrice) {
  if (price == null || oldPrice == null || price >= oldPrice) {
    return null
  }
  return Math.round(((oldPrice - price) * 100) / oldPrice)
}
