// Reads the quantity in a product name ("Сирене 400г", "Олио 1 л", "Вода 6 х 1,5 л", "Яйца 10
// бр") so prices of different packs compare per kilogram, litre or piece.

const UNITS = {
  кг: ['kg', 1],
  kg: ['kg', 1],
  г: ['kg', 0.001],
  гр: ['kg', 0.001],
  g: ['kg', 0.001],
  gr: ['kg', 0.001],
  л: ['l', 1],
  l: ['l', 1],
  мл: ['l', 0.001],
  ml: ['l', 0.001],
  бр: ['pc', 1],
}

const UNIT = '(кг|kg|гр|gr|г|g|мл|ml|л|l|бр)(?![a-zа-я])'
const NUMBER = '(\\d+(?:\\.\\d+)?)'
const PACK = new RegExp(`(?<![\\d.])(\\d+)\\s*[xх×*]\\s*${NUMBER}\\s*${UNIT}`)
const AMOUNT = new RegExp(`(?<![\\d.])${NUMBER}\\s*${UNIT}`)
// "ябълки кг", "Домати, кг": sold by the kilogram.
const PER_KG = /(?<![a-zа-я])(кг|kg)(?![a-zа-я])/

/** The quantity in a name, as { amount, unit } with unit kg, l or pc, or null. */
export function parseQuantity(name) {
  if (!name) {
    return null
  }
  const text = name.toLowerCase().replace(/(\d),(\d)/g, '$1.$2')
  const pack = text.match(PACK)
  if (pack) {
    const [unit, factor] = UNITS[pack[3]]
    return valid({ amount: Number(pack[1]) * Number(pack[2]) * factor, unit })
  }
  const single = text.match(AMOUNT)
  if (single) {
    const [unit, factor] = UNITS[single[2]]
    return valid({ amount: Number(single[1]) * factor, unit })
  }
  if (PER_KG.test(text)) {
    return { amount: 1, unit: 'kg' }
  }
  return null
}

function valid(quantity) {
  return quantity.amount > 0 && quantity.amount < 100 ? quantity : null
}

// "Бисерен ориз 1 кг" fixes the quantity of every product in it; "Сирене ... пакетирано от 200
// гр. до 1 кг" does not.
const RANGE = /от\s+[\d.,]+\s*(?:гр|г|кг|мл|л|бр)/i

/** The quantity every product of an official product group has, or null. */
export function groupQuantity(groupName) {
  if (!groupName || RANGE.test(groupName)) {
    return null
  }
  return parseQuantity(groupName)
}

/**
 * The price per kilogram, litre or piece, as { value, unit }, or null when unknown. A group with a
 * fixed quantity decides: loose cheese "от тенекия 8 кг" in "Сирене ... насипно 1 кг" is priced
 * per kilogram.
 */
export function unitPrice(price, name, groupName) {
  const quantity = groupQuantity(groupName) ?? parseQuantity(name)
  if (price == null || !quantity) {
    return null
  }
  return { value: price / quantity.amount, unit: quantity.unit }
}

export const UNIT_LABELS = { kg: 'кг', l: 'л', pc: 'бр.' }

/** "за 1 кг", "за 1 л" or "за 1 бр." */
export const perUnit = unit => `за 1 ${UNIT_LABELS[unit.unit]}`

/** "килограм", "литър" or "брой", for "Подредено по цена за ..." */
export const UNIT_NAMES = { kg: 'килограм', l: 'литър', pc: 'брой' }
