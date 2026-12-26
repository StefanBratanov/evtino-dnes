import { unitPrice } from './units.js'

/**
 * Orders products so the best buy comes first: by price per kilogram, litre or piece when the
 * names or their official product group (a name, or a function of the product) tell the
 * quantity, then the rest by price.
 */
export function rankProducts(products, groupName) {
  const groupOf = typeof groupName === 'function' ? groupName : () => groupName
  const items = products.map(product => ({
    product,
    unit: unitPrice(product.bestPrice, product.name, groupOf(product)),
  }))
  const counts = {}
  items.forEach(({ unit }) => unit && (counts[unit.unit] = (counts[unit.unit] ?? 0) + 1))
  const mainUnit = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0]
  const comparable = items.filter(item => item.unit?.unit === mainUnit)
  const others = items.filter(item => item.unit?.unit !== mainUnit)
  comparable.sort((a, b) => a.unit.value - b.unit.value || a.product.bestPrice - b.product.bestPrice)
  others.sort((a, b) => a.product.bestPrice - b.product.bestPrice)
  return [...comparable, ...others]
}

/** The best buy of each chain, best first. */
export function bestPerChain(ranked) {
  const seen = new Set()
  return ranked.filter(({ product }) => !seen.has(product.chain) && seen.add(product.chain))
}
