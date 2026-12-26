import { useShopping } from '../App.jsx'
import { day, euro } from '../format.js'
import ChainBadge from './ChainBadge.jsx'

/** A grocery from a chain's brochure. */
export default function OfferCard({ offer }) {
  const { inList, toggleInList } = useShopping()
  const key = `offer:${offer.chain}:${offer.name}:${offer.quantity ?? ''}`
  const added = inList(key)
  const name = [offer.name, offer.quantity].filter(Boolean).join(', ')
  return (
    <article className="card offer">
      <div className="card-main">
        {offer.picUrl ? <img className="thumb" src={offer.picUrl} alt="" loading="lazy" /> : null}
        <div className="card-text">
          <h3>{name}</h3>
          <p className="where">
            <ChainBadge chain={offer.chain} name={offer.chainName} />
            {offer.validUntil ? <span>до {day(offer.validUntil)}</span> : null}
          </p>
        </div>
        <div className="price">
          <strong>{offer.price == null ? 'Вижте в брошурата' : euro(offer.price)}</strong>
          {offer.discount ? (
            <span className="promo">
              <s>{euro(offer.oldPrice)}</s> −{offer.discount}%
            </span>
          ) : null}
        </div>
      </div>
      <div className="actions">
        <button
          className={added ? 'added' : 'secondary'}
          aria-pressed={added}
          onClick={() => toggleInList({ key, name, chain: offer.chain, price: offer.price })}
        >
          {added ? '✓ В списъка' : '+ Добави в списъка'}
        </button>
      </div>
    </article>
  )
}
