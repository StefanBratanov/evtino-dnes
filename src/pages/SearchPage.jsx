import { BackButton } from '../App.jsx'
import { getGroups } from '../api.js'
import { kindsFor } from '../categories.js'
import Offers from '../components/Offers.jsx'
import OfficialPrices from '../components/OfficialPrices.jsx'
import SearchBox from '../components/SearchBox.jsx'
import { Failed, Loading } from '../components/Status.jsx'
import { useAsync } from '../hooks.js'

export default function SearchPage({ text }) {
  const groups = useAsync(getGroups, [])
  const kinds = text ? kindsFor(text) : []
  return (
    <>
      <BackButton />
      <h1>Търсене</h1>
      <SearchBox key={text} initial={text} />
      {!text ? (
        <p className="hint">Напишете какво търсите, например „грозде“, „боб“ или „кашкавал“.</p>
      ) : (
        <>
          {kinds.length ? (
            <section aria-labelledby="kinds">
              <h2 id="kinds">Сравнете по магазини</h2>
              <div className="kinds">
                {kinds.map(({ category, kind, index }) => (
                  <a key={kind.label} className="kind" href={`#/k/${category.id}/${index}`}>
                    {category.emoji} {kind.label}
                  </a>
                ))}
              </div>
            </section>
          ) : null}
          {groups.loading ? (
            <Loading />
          ) : groups.error ? (
            <Failed retry={groups.retry} />
          ) : (
            <OfficialPrices key={text} title={text} text={text} groups={groups.data} />
          )}
          <Offers title={`„${text}“ в брошурите тази седмица`} text={text} />
        </>
      )}
    </>
  )
}
