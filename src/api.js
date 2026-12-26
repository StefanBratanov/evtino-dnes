// The Sofia supermarkets API, through its caching proxy.
export const API_URL =
  import.meta.env.VITE_API_URL ?? 'https://sofia-supermarkets-api-proxy.stefan-bratanov.workers.dev'

const cache = new Map()

async function get(path, params = {}) {
  const query = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.append(key, value)
    }
  })
  const url = `${API_URL}${path}${query.size ? `?${query}` : ''}`
  if (!cache.has(url)) {
    const request = fetch(url).then(response => {
      if (!response.ok) {
        throw new Error(`${response.status} ${url}`)
      }
      return response.json()
    })
    // A failed request is tried again next time.
    request.catch(() => cache.delete(url))
    cache.set(url, request)
  }
  return cache.get(url)
}

/** The official product groups (bread, milk, cheese...). */
export const getGroups = () => get('/v2/categories')

/** Chains with official prices, and the day their prices are for. */
export const getChains = () => get('/v2/chains')

const PAGE_SIZE = 200
const MAX_PAGES = 5

/** Official prices, cheapest first, of one product group or matching a text. */
export async function getProducts({ group, text }) {
  const products = []
  for (let page = 0; page < MAX_PAGES; page++) {
    const result = await get('/v2/products', {
      category: group,
      q: text,
      sort: 'price',
      size: PAGE_SIZE,
      page,
    })
    products.push(...result.items)
    if (products.length >= result.total || result.items.length === 0) {
      break
    }
  }
  return products
}

/** Days on which a product's prices changed, for the last 90 days. */
export const getHistory = id => get(`/v2/products/${id}/history`)

/** Groceries from this week's brochures, biggest discount first. */
export async function getOffers({ category, text }) {
  const result = await get('/v2/offers', {
    group: 'food',
    category,
    q: text,
    sort: 'discount',
    size: 500,
  })
  return result.items
}
