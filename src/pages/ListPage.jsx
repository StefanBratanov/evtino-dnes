import { useState } from 'react'
import { BackButton, useShopping } from '../App.jsx'
import ChainBadge from '../components/ChainBadge.jsx'
import { euro } from '../format.js'

/** The shopping list, by shop, with what each shop's part costs. */
export default function ListPage() {
  const { list, setList, chainName } = useShopping()
  const [copied, setCopied] = useState(false)

  if (list.length === 0) {
    return (
      <>
        <BackButton />
        <h1>Моят списък</h1>
        <p className="status">
          Списъкът е празен. Натиснете „+ Добави в списъка“ до продукт, за да го запишете тук.
        </p>
        <a className="primary button" href="#/">
          Към продуктите
        </a>
      </>
    )
  }

  const chains = [...new Set(list.map(item => item.chain))]
  const total = items => items.reduce((sum, item) => sum + (item.price ?? 0), 0)
  const toggle = key =>
    setList(items => items.map(item => (item.key === key ? { ...item, done: !item.done } : item)))
  const remove = key => setList(items => items.filter(item => item.key !== key))

  const text = chains
    .map(chain => {
      const items = list.filter(item => item.chain === chain)
      return `${chainName(chain)}:\n${items.map(item => `- ${item.name} (${euro(item.price)})`).join('\n')}`
    })
    .join('\n\n')
  const share = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Списък за пазаруване', text })
      } else {
        await navigator.clipboard.writeText(text)
        setCopied(true)
      }
    } catch {
      // The user closed the share sheet.
    }
  }

  return (
    <>
      <BackButton />
      <h1>Моят списък</h1>
      <p className="hint">Отметнете това, което вече сте взели.</p>
      {chains.map(chain => {
        const items = list.filter(item => item.chain === chain)
        return (
          <section key={chain} className="list-shop">
            <h2>
              <ChainBadge chain={chain} />
              <span className="list-total">{euro(total(items))}</span>
            </h2>
            <ul className="list">
              {items.map(item => (
                <li key={item.key} className={item.done ? 'done' : undefined}>
                  <label>
                    <input type="checkbox" checked={item.done} onChange={() => toggle(item.key)} />
                    <span className="list-name">{item.name}</span>
                    <span className="list-price">{euro(item.price)}</span>
                  </label>
                  <button className="remove" onClick={() => remove(item.key)} aria-label={`Махни ${item.name}`}>
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
      <p className="grand-total">
        Общо: <strong>{euro(total(list))}</strong>
      </p>
      <div className="list-actions">
        <button className="primary" onClick={share}>
          {copied ? '✓ Копирано' : 'Изпрати списъка'}
        </button>
        <button className="secondary" onClick={() => setList(items => items.filter(item => !item.done))}>
          Махни отметнатите
        </button>
        <button
          className="secondary"
          onClick={() => window.confirm('Да изчистя ли целия списък?') && setList([])}
        >
          Изчисти всичко
        </button>
      </div>
    </>
  )
}
