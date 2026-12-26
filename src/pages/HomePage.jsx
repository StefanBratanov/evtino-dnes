import { CATEGORIES } from '../categories.js'
import SearchBox from '../components/SearchBox.jsx'

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <h1>Къде е най-евтино днес?</h1>
        <p>Сравнете цените на всекидневните продукти във всички големи магазини в София.</p>
        <SearchBox />
      </section>

      <h2>Изберете продукт</h2>
      <ul className="categories">
        {CATEGORIES.map(category => (
          <li key={category.id}>
            <a className="category" href={`#/k/${category.id}`}>
              <span className="emoji" aria-hidden="true">
                {category.emoji}
              </span>
              <span>{category.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}
