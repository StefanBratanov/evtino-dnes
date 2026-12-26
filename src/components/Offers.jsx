import { useMemo, useState } from 'react'
import { useShopping } from '../App.jsx'
import { getOffers } from '../api.js'
import { useAsync } from '../hooks.js'
import OfferCard from './OfferCard.jsx'
import { Failed, Loading } from './Status.jsx'

const STEP = 6

/** This week's brochure offers of a category, or matching a text. */
export default function Offers({ title, category, text }) {
  const { isShown, chainsOff } = useShopping()
  const offers = useAsync(() => getOffers({ category, text }), [category, text])
  const [shown, setShown] = useState(STEP)
  const visible = useMemo(
    () => (offers.data ?? []).filter(offer => isShown(offer.chain)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [offers.data, chainsOff],
  )

  return (
    <section aria-labelledby="offers" className="offers">
      <h2 id="offers">{title}</h2>
      {offers.loading ? (
        <Loading text="Зареждане на брошурите…" />
      ) : offers.error ? (
        <Failed retry={offers.retry} />
      ) : visible.length === 0 ? (
        <p className="status">Тази седмица няма оферти.</p>
      ) : (
        <>
          <div className="cards">
            {visible.slice(0, shown).map(offer => (
              <OfferCard key={`${offer.chain}:${offer.name}:${offer.quantity}:${offer.price}`} offer={offer} />
            ))}
          </div>
          {shown < visible.length ? (
            <button className="more" onClick={() => setShown(shown + STEP * 2)}>
              Покажи още оферти ({visible.length - shown})
            </button>
          ) : null}
        </>
      )}
    </section>
  )
}
