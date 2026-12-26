// The everyday groceries the site compares. Each kind points at a product group of the official
// КЗП prices (by the start of its name in /v2/categories), and each category at the brochure
// offers the API classified the same way (/v2/offers?group=food&category=...).
export const CATEGORIES = [
  {
    id: 'cheese',
    label: 'Сирене и кашкавал',
    emoji: '🧀',
    kinds: [
      { label: 'Сирене на кило', group: 'Сирене от краве мляко насипно' },
      { label: 'Сирене в пакет', group: 'Сирене от краве мляко пакетирано' },
      { label: 'Кашкавал на кило', group: 'Кашкавал от краве мляко насипно' },
      { label: 'Кашкавал в пакет', group: 'Кашкавал от краве мляко пакетирано' },
    ],
  },
  {
    id: 'dairy',
    label: 'Мляко, масло, извара',
    emoji: '🥛',
    kinds: [
      { label: 'Прясно мляко', group: 'Прясно мляко' },
      { label: 'Кисело мляко', group: 'Кисело мляко' },
      { label: 'Краве масло', group: 'Краве масло' },
      { label: 'Извара на кило', group: 'Извара насипна' },
      { label: 'Извара в пакет', group: 'Извара пакетирана' },
    ],
  },
  {
    id: 'meat',
    label: 'Месо',
    emoji: '🍗',
    kinds: [
      { label: 'Цяло пиле', group: 'Прясно охладено пиле' },
      { label: 'Пилешко филе', group: 'Пилешко филе' },
      { label: 'Пилешки бут', group: 'Пилешки бут' },
      { label: 'Свинска плешка', group: 'Прясно свинско месо плешка' },
      { label: 'Свински бут', group: 'Прясно свинско месо бут' },
      { label: 'Свински врат', group: 'Прясно свинско месо врат' },
      { label: 'Свински шол', group: 'Прясно свинско месо шол' },
      { label: 'Свинско за готвене', group: 'Свинско месо за готвене' },
      { label: 'Телешки шол', group: 'Телешко месо шол' },
      { label: 'Телешко за готвене', group: 'Телешко месо за готвене' },
      { label: 'Кайма', group: 'Мляно месо' },
    ],
  },
  {
    id: 'deli',
    label: 'Колбаси и кренвирши',
    emoji: '🥓',
    kinds: [
      { label: 'Кренвирши', group: 'Кренвирши' },
      { label: 'Пресни колбаси', group: 'Колбаси пресни' },
      { label: 'Сухи колбаси', group: 'Колбаси сухи' },
    ],
  },
  {
    id: 'fish',
    label: 'Риба',
    emoji: '🐟',
    kinds: [
      { label: 'Охладена риба', group: 'Риба охладена' },
      { label: 'Замразена риба', group: 'Риба замразена' },
    ],
  },
  {
    id: 'eggs',
    label: 'Яйца',
    emoji: '🥚',
    kinds: [
      { label: 'Яйца размер M', group: 'Яйца размер М' },
      { label: 'Яйца размер L', group: 'Яйца размер L' },
    ],
  },
  {
    id: 'fruit',
    label: 'Плодове',
    emoji: '🍎',
    kinds: [
      { label: 'Ябълки', group: 'Ябълки' },
      { label: 'Банани', group: 'Банани' },
      { label: 'Портокали', group: 'Портокали' },
      { label: 'Лимони', group: 'Лимони' },
    ],
  },
  {
    id: 'vegetables',
    label: 'Зеленчуци',
    emoji: '🥕',
    kinds: [
      { label: 'Домати', group: 'Домати' },
      { label: 'Краставици', group: 'Краставици' },
      { label: 'Картофи', group: 'Картофи' },
      { label: 'Кромид лук', group: 'Кромид лук' },
      { label: 'Моркови', group: 'Моркови' },
      { label: 'Бяло зеле', group: 'Бяло зеле' },
      { label: 'Чесън', group: 'Зрял чесън' },
      { label: 'Гъби', group: 'Пресни гъби' },
    ],
  },
  {
    id: 'grains',
    label: 'Ориз, боб, леща, макарони',
    emoji: '🍚',
    kinds: [
      { label: 'Ориз', group: 'Бисерен ориз' },
      { label: 'Боб', group: 'Боб, пакетиран' },
      { label: 'Леща', group: 'Леща' },
      { label: 'Макарони', group: 'Макарони' },
      { label: 'Спагети', group: 'Спагети' },
    ],
  },
  {
    id: 'pantry',
    label: 'Олио, захар, брашно',
    emoji: '🌻',
    kinds: [
      { label: 'Олио', group: 'Олио' },
      { label: 'Захар', group: 'Бяла захар' },
      { label: 'Брашно тип 500', group: 'Брашно тип 500' },
      { label: 'Брашно екстра', group: 'Брашно екстра' },
      { label: 'Сол', group: 'Готварска сол' },
      { label: 'Зехтин', group: 'Зехтин' },
      { label: 'Винен оцет', group: 'Винен оцет' },
      { label: 'Ябълков оцет', group: 'Ябълков оцет' },
    ],
  },
  {
    id: 'canned',
    label: 'Консерви и лютеница',
    emoji: '🥫',
    kinds: [
      { label: 'Лютеница', group: 'Лютеница' },
      { label: 'Боб консерва', group: 'Консерви боб' },
      { label: 'Грах консерва', group: 'Консерви грах' },
      { label: 'Домати консерва', group: 'Консервирани домати' },
      { label: 'Маслини', group: 'Маслини' },
    ],
  },
  {
    id: 'bakery',
    label: 'Хляб, кори, баница',
    emoji: '🍞',
    kinds: [
      { label: 'Бял хляб', group: 'Бял хляб' },
      { label: 'Хляб Добруджа', group: 'Хляб Добруджа' },
      { label: 'Типов хляб', group: 'Типов хляб' },
      { label: 'Ръжен хляб', group: 'Ръжен хляб' },
      { label: 'Точени кори', group: 'Точени кори' },
      { label: 'Баница', group: 'Баница' },
    ],
  },
]

export const categoryById = id => CATEGORIES.find(category => category.id === id)

/** The official product group of a kind, from the list /v2/categories returns. */
export function officialGroup(kind, groups) {
  return groups.find(group => group.name.startsWith(kind.group))
}

/** The kinds a search text is about: "ябълка" finds Ябълки, "сирене" both kinds of cheese. */
export function kindsFor(text) {
  const words = text.toLowerCase().match(/\p{L}+/gu) ?? []
  // Bulgarian endings change ("ябълка", "ябълки"), so the start of each word is compared.
  const stems = words.filter(word => word.length >= 3).map(word => word.slice(0, Math.max(3, word.length - 2)))
  if (stems.length === 0) {
    return []
  }
  return CATEGORIES.flatMap(category =>
    category.kinds
      .map((kind, index) => ({ category, kind, index }))
      .filter(({ kind }) => {
        const name = `${kind.label} ${kind.group}`.toLowerCase()
        return stems.every(stem => name.match(/\p{L}+/gu).some(word => word.startsWith(stem)))
      }),
  )
}

/** The ids of the official product groups the site covers. */
export function coveredGroups(groups) {
  return new Set(
    CATEGORIES.flatMap(category => category.kinds)
      .map(kind => officialGroup(kind, groups)?.id)
      .filter(id => id != null),
  )
}

// Chains most people do not do their groceries in: a wholesaler that needs a card and
// drugstores. They are off until the user turns them on.
export const CHAINS_OFF_BY_DEFAULT = ['metro', 'dm', 'lilly']
