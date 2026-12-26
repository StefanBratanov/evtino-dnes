import { describe, expect, test } from 'vitest'
import { groupQuantity, parseQuantity, perUnit, unitPrice } from '../src/units.js'

describe('parseQuantity', () => {
  test.each([
    ['СИРЕНЕ КРАВЕ САЛАМУРЕНО МИЛККОМ 400Г ВАКУУМ', 0.4, 'kg'],
    ['1КГ ОРИЗ БИСЕРЕН MC', 1, 'kg'],
    ['Краве масло 82% 125 гр.', 0.125, 'kg'],
    ['Прясно мляко 3.6% 1л', 1, 'l'],
    ['Олио 1,5 л', 1.5, 'l'],
    ['Минерална вода 6 х 1,5 л', 9, 'l'],
    ['Кисело мляко 2x400g', 0.8, 'kg'],
    ['Яйца размер М 10 бр.', 10, 'pc'],
    ['ябълки мрежа кг', 1, 'kg'],
    ['Лютеница 260 ml', 0.26, 'l'],
  ])('%s', (name, amount, unit) => {
    const quantity = parseQuantity(name)
    expect(quantity.unit).toBe(unit)
    expect(quantity.amount).toBeCloseTo(amount)
  })

  test.each([['Ориз Ризон'], ['Сирене 100% краве'], ['Хляб Добруджа 2026 година'], [''], [null]])(
    'no quantity in %s',
    name => expect(parseQuantity(name)).toBeNull(),
  )
})

describe('groupQuantity', () => {
  test('a group with a fixed quantity', () => {
    expect(groupQuantity('Бисерен ориз 1 кг')).toEqual({ amount: 1, unit: 'kg' })
    expect(groupQuantity('Прясно мляко от 2 % до 3.6 % 1 л')).toEqual({ amount: 1, unit: 'l' })
  })

  test('a group of different packs', () => {
    expect(groupQuantity('Сирене от краве мляко пакетирано от 200 гр. до 1 кг')).toBeNull()
    expect(groupQuantity('Яйца размер М от 6 бр. до 10 бр. Подово отглеждане')).toBeNull()
    expect(groupQuantity(undefined)).toBeNull()
  })
})

test('unitPrice uses a fixed group quantity, then the name', () => {
  expect(unitPrice(4.19, 'Бяло краве сирене 8 кг', 'Сирене от краве мляко насипно 1 кг')).toEqual({
    value: 4.19,
    unit: 'kg',
  })
  expect(unitPrice(2, 'Сирене 400 г', 'Сирене пакетирано от 200 гр. до 1 кг')).toEqual({
    value: 5,
    unit: 'kg',
  })
  expect(unitPrice(1.53, 'Ориз Ризон', 'Бисерен ориз 1 кг')).toEqual({ value: 1.53, unit: 'kg' })
  expect(unitPrice(2, 'Сирене', 'Сирене пакетирано от 200 гр. до 1 кг')).toBeNull()
  expect(unitPrice(null, 'Ориз 1 кг')).toBeNull()
})

test('perUnit', () => {
  expect(perUnit({ value: 2, unit: 'kg' })).toBe('за 1 кг')
  expect(perUnit({ value: 2, unit: 'l' })).toBe('за 1 л')
  expect(perUnit({ value: 2, unit: 'pc' })).toBe('за 1 бр.')
})
