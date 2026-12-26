import { createContext, useContext, useEffect, useMemo } from 'react'
import { getChains } from './api.js'
import { DEFAULT_CHAINS } from './categories.js'
import { day } from './format.js'
import { go, useAsync, useRoute, useStored } from './hooks.js'
import CategoryPage from './pages/CategoryPage.jsx'
import HomePage from './pages/HomePage.jsx'
import ListPage from './pages/ListPage.jsx'
import SearchPage from './pages/SearchPage.jsx'
import ShopsPage from './pages/ShopsPage.jsx'

const Shopping = createContext(null)

/** The chains, the shops the user goes to and the shopping list, shared by every page. */
export const useShopping = () => useContext(Shopping)

const TEXT_SIZES = [
  { scale: 1, label: 'Нормални букви' },
  { scale: 1.15, label: 'Големи букви' },
  { scale: 1.3, label: 'Много големи букви' },
]

export default function App() {
  const route = useRoute()
  const chains = useAsync(getChains, [])
  const [chainsOn, setChainsOn] = useStored('evtino-dnes.chainsOn', DEFAULT_CHAINS)
  const [list, setList] = useStored('evtino-dnes.list', [])
  const [textSize, setTextSize] = useStored('evtino-dnes.textSize', 0)

  useEffect(() => {
    document.documentElement.style.fontSize = `${(TEXT_SIZES[textSize] ?? TEXT_SIZES[0]).scale * 100}%`
  }, [textSize])

  const shopping = useMemo(() => {
    const names = Object.fromEntries((chains.data ?? []).map(chain => [chain.id, chain.name]))
    return {
      chains: chains.data ?? [],
      chainName: (id, fallback) => names[id] ?? fallback ?? id,
      isShown: id => chainsOn.includes(id),
      // Whether some chains are left out, for messages like "в избраните магазини".
      someChainsOff: (chains.data ?? []).some(chain => !chainsOn.includes(chain.id)),
      chainsOn,
      setChainsOn,
      list,
      inList: key => list.some(item => item.key === key),
      toggleInList: item =>
        setList(items =>
          items.some(other => other.key === item.key)
            ? items.filter(other => other.key !== item.key)
            : [...items, { ...item, done: false }],
        ),
      setList,
    }
  }, [chains.data, chainsOn, setChainsOn, list, setList])

  const [page, ...rest] = route.parts
  const nextSize = (textSize + 1) % TEXT_SIZES.length
  const latest = (chains.data ?? []).map(chain => chain.priceDate).sort().at(-1)

  return (
    <Shopping.Provider value={shopping}>
      <header className="top">
        <a className="brand" href="#/">
          <img src={`${import.meta.env.BASE_URL}basket.svg`} alt="" width="40" height="40" />
          <span>Евтино днес</span>
        </a>
        <button
          className="text-size"
          onClick={() => setTextSize(nextSize)}
          aria-label={`${TEXT_SIZES[nextSize].label}`}
          title={TEXT_SIZES[nextSize].label}
        >
          <span aria-hidden="true">А</span>
          <span aria-hidden="true" className="big">
            А
          </span>
        </button>
      </header>

      <main>
        {page === 'k' ? (
          <CategoryPage categoryId={rest[0]} kindIndex={Number(rest[1] ?? 0)} />
        ) : page === 'search' ? (
          <SearchPage text={route.params.get('q') ?? ''} />
        ) : page === 'list' ? (
          <ListPage />
        ) : page === 'shops' ? (
          <ShopsPage />
        ) : (
          <HomePage />
        )}
      </main>

      <footer className="sources">
        <p>
          Цените са официалните цени, които магазините подават всеки ден към КЗП (
          <a href="https://kolkostruva.bg/" target="_blank" rel="noreferrer">
            kolkostruva.bg
          </a>
          ), за магазините в София
          {latest ? `, последно за ${day(latest)}` : ''}. Офертите са от брошурите на веригите.
          Цената на касата може да е различна.
        </p>
      </footer>

      <nav className="tabs" aria-label="Основно меню">
        <Tab href="#/" icon="🏠" label="Начало" active={!page} />
        <Tab href="#/search" icon="🔍" label="Търсене" active={page === 'search'} />
        <Tab
          href="#/list"
          icon="📝"
          label="Списък"
          active={page === 'list'}
          badge={list.filter(item => !item.done).length}
        />
        <Tab href="#/shops" icon="🏪" label="Магазини" active={page === 'shops'} />
      </nav>
    </Shopping.Provider>
  )
}

function Tab({ href, icon, label, active, badge }) {
  return (
    <a className={`tab${active ? ' active' : ''}`} href={href} aria-current={active ? 'page' : undefined}>
      <span className="tab-icon" aria-hidden="true">
        {icon}
        {badge ? <span className="badge">{badge}</span> : null}
      </span>
      <span>{label}</span>
      {badge ? <span className="visually-hidden">, {badge} неща</span> : null}
    </a>
  )
}

export function BackButton({ to = '/', label = 'Назад' }) {
  return (
    <button className="back" onClick={() => go(to)}>
      ← {label}
    </button>
  )
}
