import { useMemo, useState } from 'react'
import { useShopping } from '../App.jsx'
import { getProducts } from '../api.js'
import { coveredGroups } from '../categories.js'
import { bestPerChain, rankProducts } from '../compare.js'
import { euro, productName } from '../format.js'
import { useAsync } from '../hooks.js'
import { perUnit, UNIT_NAMES } from '../units.js'
import ChainBadge from './ChainBadge.jsx'
import ProductCard from './ProductCard.jsx'
import { Failed, Loading } from './Status.jsx'

const STEP = 20

/**
 * Official prices of a product group, or of products matching a text in the groups the site
 * covers, best buy first.
 */
export default function OfficialPrices({ title, group, text, groups = [] }) {
  const { isShown, chainsOn, someChainsOff } = useShopping()
  const products = useAsync(() => getProducts({ group: group?.id, text }), [group?.id, text])
  const [shown, setShown] = useState(STEP)

  const ranked = useMemo(() => {
    const covered = coveredGroups(groups)
    const names = Object.fromEntries(groups.map(other => [other.id, other.name]))
    const shown = (products.data ?? []).filter(
      product => isShown(product.chain) && (group || covered.has(product.categoryId)),
    )
    return rankProducts(shown, product => group?.name ?? names[product.categoryId])
    // isShown changes with chainsOn
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products.data, chainsOn, group, groups])
  const perChain = useMemo(() => bestPerChain(ranked), [ranked])

  if (products.loading) {
    return <Loading />
  }
  if (products.error) {
    return <Failed retry={products.retry} />
  }
  if (ranked.length === 0) {
    return (
      <p className="status">
        {text
          ? `В официалните цени няма „${text}“${someChainsOff ? ' в избраните магазини' : ''}. Вижте брошурите по-долу.`
          : `Няма цени${someChainsOff ? ' в избраните магазини' : ''}.`}
      </p>
    )
  }

  return (
    <>
      {group && perChain.length > 1 ? (
        <section aria-labelledby="per-chain">
          <h2 id="per-chain">{title}: най-евтино във всеки магазин</h2>
          {perChain[0].unit ? (
            <p className="hint">
              Подредено по цената за 1 {UNIT_NAMES[perChain[0].unit.unit]}, за да се сравняват различни опаковки.
            </p>
          ) : null}
          <ol className="per-chain">
            {perChain.map(({ product, unit }, index) => {
              const promo = product.minPromoPrice != null && product.minPromoPrice < product.minPrice
              return (
                <li key={product.chain} className={index === 0 ? 'first' : undefined}>
                  <ChainBadge chain={product.chain} />
                  <span className="per-chain-name">{productName(product.name)}</span>
                  <span className="per-chain-price">
                    <strong>{euro(product.bestPrice)}</strong>
                    {promo ? <span className="promo">промоция</span> : null}
                    {unit ? (
                      <small>
                        {euro(unit.value)} {perUnit(unit)}
                      </small>
                    ) : null}
                  </span>
                </li>
              )
            })}
          </ol>
        </section>
      ) : null}

      <section aria-labelledby="all-products">
        <h2 id="all-products">
          {group ? 'Всички продукти' : 'Цени в магазините'} ({ranked.length})
        </h2>
        <p className="hint">Подредени от най-изгодния.</p>
        <div className="cards">
          {ranked.slice(0, shown).map(({ product, unit }, index) => (
            <ProductCard key={product.id} product={product} unit={unit} best={index === 0} />
          ))}
        </div>
        {shown < ranked.length ? (
          <button className="more" onClick={() => setShown(shown + STEP)}>
            Покажи още ({ranked.length - shown})
          </button>
        ) : null}
      </section>
    </>
  )
}
