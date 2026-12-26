import { expect, test } from 'vitest'
import { bestPerChain, rankProducts } from '../src/compare.js'

const product = (id, chain, name, bestPrice) => ({ id, chain, name, bestPrice })

test('ranks by price per kilogram, then products without a quantity by price', () => {
  const ranked = rankProducts(
    [
      product(1, 'lidl', 'Сирене 400 г', 3),
      product(2, 'billa', 'Сирене 1 кг', 6.5),
      product(3, 'kaufland', 'Сирене', 2),
      product(4, 'lidl', 'Сирене 200 г', 1.1),
      product(5, 'dar', 'Сирене 2 бр.', 1),
    ],
    'Сирене пакетирано от 200 гр. до 1 кг',
  )
  expect(ranked.map(item => item.product.id)).toEqual([4, 2, 1, 5, 3])
  expect(ranked[0].unit.value).toBeCloseTo(5.5)
  expect(bestPerChain(ranked).map(item => item.product.chain)).toEqual([
    'lidl',
    'billa',
    'dar',
    'kaufland',
  ])
})

test('the group can depend on the product', () => {
  const ranked = rankProducts(
    [product(1, 'lidl', 'Ориз', 1.5), product(2, 'billa', 'Сирене', 2)],
    item => (item.id === 1 ? 'Бисерен ориз 1 кг' : undefined),
  )
  expect(ranked.map(item => item.unit)).toEqual([{ value: 1.5, unit: 'kg' }, null])
})
