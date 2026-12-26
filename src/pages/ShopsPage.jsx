import { BackButton, useShopping } from '../App.jsx'
import { DEFAULT_CHAINS } from '../categories.js'
import { day } from '../format.js'

/** The chains whose prices are shown. */
export default function ShopsPage() {
  const { chains, chainsOn, setChainsOn } = useShopping()
  const toggle = id =>
    setChainsOn(on => (on.includes(id) ? on.filter(other => other !== id) : [...on, id]))
  const sorted = [...chains].sort((a, b) => b.storeCount - a.storeCount)

  return (
    <>
      <BackButton />
      <h1>Моите магазини</h1>
      <p className="hint">Изберете магазините, в които пазарувате. Ще виждате цените само от тях.</p>
      <div className="list-actions">
        <button className="secondary" onClick={() => setChainsOn(DEFAULT_CHAINS)}>
          Billa, Lidl, Fantastico и Kaufland
        </button>
        <button className="secondary" onClick={() => setChainsOn(chains.map(chain => chain.id))}>
          Избери всички
        </button>
        <button className="secondary" onClick={() => setChainsOn([])}>
          Махни всички
        </button>
      </div>
      <ul className="shops">
        {sorted.map(chain => (
          <li key={chain.id}>
            <label>
              <input type="checkbox" checked={chainsOn.includes(chain.id)} onChange={() => toggle(chain.id)} />
              <span className="shop-name">{chain.name}</span>
              <span className="shop-info">
                {chain.storeCount} {chain.storeCount === 1 ? 'магазин' : 'магазина'} в София · цени за{' '}
                {day(chain.priceDate)}
              </span>
            </label>
          </li>
        ))}
      </ul>
    </>
  )
}
