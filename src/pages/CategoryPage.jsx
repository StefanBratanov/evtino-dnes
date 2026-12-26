import { BackButton } from '../App.jsx'
import { getGroups } from '../api.js'
import { categoryById, officialGroup } from '../categories.js'
import Offers from '../components/Offers.jsx'
import OfficialPrices from '../components/OfficialPrices.jsx'
import { Failed, Loading } from '../components/Status.jsx'
import { useAsync } from '../hooks.js'
import HomePage from './HomePage.jsx'

export default function CategoryPage({ categoryId, kindIndex }) {
  const category = categoryById(categoryId)
  const groups = useAsync(getGroups, [])
  if (!category) {
    return <HomePage />
  }
  const kind = category.kinds[kindIndex] ?? category.kinds[0]
  const group = groups.data && officialGroup(kind, groups.data)

  return (
    <>
      <BackButton />
      <h1>
        <span aria-hidden="true">{category.emoji}</span> {category.label}
      </h1>
      <p className="hint">Какво търсите?</p>
      <div className="kinds" role="group" aria-label="Вид продукт">
        {category.kinds.map((other, index) => (
          <a
            key={other.label}
            className={`kind${other === kind ? ' selected' : ''}`}
            href={`#/k/${category.id}/${index}`}
            aria-current={other === kind ? 'true' : undefined}
          >
            {other.label}
          </a>
        ))}
      </div>

      {groups.loading ? (
        <Loading />
      ) : groups.error ? (
        <Failed retry={groups.retry} />
      ) : group ? (
        <OfficialPrices key={group.id} title={kind.label} group={group} />
      ) : (
        <p className="status">Днес няма цени за {kind.label.toLowerCase()}.</p>
      )}

      <Offers
        category={category.id}
        title={`${category.label} в брошурите тази седмица`}
      />
    </>
  )
}
