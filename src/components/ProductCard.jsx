import { useState } from 'react'
import { useShopping } from '../App.jsx'
import { getHistory } from '../api.js'
import { day, euro, percentOff, productName } from '../format.js'
import { useAsync } from '../hooks.js'
import { UNIT_LABELS } from '../units.js'
import ChainBadge from './ChainBadge.jsx'
import { Failed, Loading } from './Status.jsx'

/** A product with its official prices in one chain's Sofia stores. */
export default function ProductCard({ product, unit, best }) {
  const { inList, toggleInList } = useShopping()
  const [open, setOpen] = useState(false)
  const name = productName(product.name)
  const promo = product.minPromoPrice != null && product.minPromoPrice < product.minPrice
  const key = `kzp:${product.id}`
  const added = inList(key)

  return (
    <article className={`card${best ? ' best' : ''}`}>
      {best ? <p className="best-label">Най-изгодно</p> : null}
      <div className="card-main">
        <div className="card-text">
          <h3>{name}</h3>
          <p className="where">
            <ChainBadge chain={product.chain} />
            <span>
              в {product.storeCount} {product.storeCount === 1 ? 'магазин' : 'магазина'}
            </span>
          </p>
        </div>
        <div className="price">
          <strong>{euro(product.bestPrice)}</strong>
          {promo ? (
            <span className="promo">
              <s>{euro(product.minPrice)}</s> −{percentOff(product.bestPrice, product.minPrice)}%
            </span>
          ) : null}
          {unit ? (
            <span className="unit">
              {euro(unit.value)} за {unit.unit === 'pc' ? '1 бр.' : `1 ${UNIT_LABELS[unit.unit]}`}
            </span>
          ) : null}
        </div>
      </div>
      <div className="actions">
        <button
          className={added ? 'added' : 'secondary'}
          aria-pressed={added}
          onClick={() =>
            toggleInList({
              key,
              name,
              chain: product.chain,
              price: product.bestPrice,
            })
          }
        >
          {added ? '✓ В списъка' : '+ Добави в списъка'}
        </button>
        <button className="link" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Скрий' : 'Подробности'}
        </button>
      </div>
      {open ? <Details product={product} promo={promo} /> : null}
    </article>
  )
}

function Details({ product, promo }) {
  const history = useAsync(() => getHistory(product.id), [product.id])
  const changes = (history.data ?? []).slice().reverse()
  return (
    <div className="details">
      <p>
        <b>Най-ниска цена:</b> {euro(product.bestPrice)} в {product.bestStore}
      </p>
      {product.storeCount > 1 ? (
        <p>
          <b>В различните магазини:</b> от {euro(product.minPrice)} до {euro(product.maxPrice)}, най-често{' '}
          {euro(product.medianPrice)}
        </p>
      ) : null}
      {promo ? (
        <p>
          <b>Промоция</b> в {product.promoStoreCount}{' '}
          {product.promoStoreCount === 1 ? 'магазин' : 'магазина'}
        </p>
      ) : null}
      <p className="muted">Цените са за {day(product.priceDate)}.</p>
      <h4>Как се е променяла цената</h4>
      {history.loading ? (
        <Loading text="Зареждане…" />
      ) : history.error ? (
        <Failed retry={history.retry} />
      ) : changes.length <= 1 ? (
        <p>Не се е променяла от {day(changes[0]?.date ?? product.priceDate)}.</p>
      ) : (
        <ul className="history">
          {changes.slice(0, 8).map(change => (
            <li key={change.date}>
              <span>от {day(change.date)}</span>
              <span>
                {euro(Math.min(change.minPrice, change.minPromoPrice ?? Infinity))}
                {change.minPromoPrice != null && change.minPromoPrice < change.minPrice ? ' (промоция)' : ''}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
