import { expect, test } from 'vitest'
import { day, euro, percentOff, productName } from '../src/format.js'

test('euro', () => {
  expect(euro(1.5).replace(/\s/g, ' ')).toBe('1,50 €')
  expect(euro(null)).toBe('')
})

test('day', () => {
  expect(day('2026-12-25')).toBe('25 декември')
  expect(day(null)).toBe('')
})

test('names in capitals read in sentence case', () => {
  expect(productName('***СИРЕНЕ КРАВЕ МИЛККОМ 400Г')).toBe('Сирене краве милкком 400г')
  expect(productName('#Селска вита баничка 120г')).toBe('Селска вита баничка 120г')
  expect(productName('Krina Ориз')).toBe('Krina Ориз')
  expect(productName('123')).toBe('123')
})

test('percentOff', () => {
  expect(percentOff(0.75, 1)).toBe(25)
  expect(percentOff(1, 1)).toBeNull()
  expect(percentOff(null, 1)).toBeNull()
})
