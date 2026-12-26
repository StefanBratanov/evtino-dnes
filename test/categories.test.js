import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { CATEGORIES, categoryById, coveredGroups, kindsFor, officialGroup } from '../src/categories.js'

// /v2/categories as the API returned it.
const groups = JSON.parse(readFileSync(new URL('./groups.json', import.meta.url), 'utf8'))

test('every kind has exactly one official product group', () => {
  CATEGORIES.flatMap(category => category.kinds).forEach(kind => {
    const matching = groups.filter(group => group.name.startsWith(kind.group))
    expect(matching.map(group => group.name), kind.label).toHaveLength(1)
    expect(officialGroup(kind, groups)).toBe(matching[0])
  })
})

test('categories by id', () => {
  expect(categoryById('grains').label).toBe('Ориз, боб, леща, макарони')
  expect(categoryById('nothing')).toBeUndefined()
})

test('kinds for a search text', () => {
  const labels = text => kindsFor(text).map(({ kind }) => kind.label)
  expect(labels('ябълки')).toEqual(['Ябълки', 'Ябълков оцет'])
  expect(labels('ориз')).toEqual(['Ориз'])
  expect(labels('Сирене')).toEqual(['Сирене на кило', 'Сирене в пакет'])
  expect(labels('бял хляб')).toEqual(['Бял хляб'])
  expect(labels('грозде')).toEqual([])
  expect(labels('а')).toEqual([])
})

test('covered groups', () => {
  const covered = coveredGroups(groups)
  expect(covered.size).toBe(CATEGORIES.flatMap(category => category.kinds).length)
  expect(covered.has(groups.find(group => group.name.startsWith('Бисерен ориз')).id)).toBe(true)
  expect(covered.has(groups.find(group => group.name.startsWith('Ракия')).id)).toBe(false)
})
