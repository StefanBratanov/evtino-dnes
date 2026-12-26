export function Loading({ text = 'Зареждане на цените…' }) {
  return (
    <p className="status" role="status">
      <span className="spinner" aria-hidden="true" /> {text}
    </p>
  )
}

export function Failed({ retry }) {
  return (
    <div className="status failed" role="alert">
      <p>Цените не се заредиха. Проверете интернета и опитайте пак.</p>
      <button className="primary" onClick={retry}>
        Опитай пак
      </button>
    </div>
  )
}
