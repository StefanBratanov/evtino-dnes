import { useState } from 'react'
import { go } from '../hooks.js'

export default function SearchBox({ initial = '' }) {
  const [text, setText] = useState(initial)
  const submit = event => {
    event.preventDefault()
    const query = text.trim()
    if (query) {
      go(`/search?q=${encodeURIComponent(query)}`)
    }
  }
  return (
    <form className="search" role="search" onSubmit={submit}>
      <label htmlFor="search" className="visually-hidden">
        Търсене на продукт
      </label>
      <input
        id="search"
        type="search"
        value={text}
        onChange={event => setText(event.target.value)}
        placeholder="Например: грозде, ориз, сирене"
        enterKeyHint="search"
        autoComplete="off"
      />
      <button className="primary" type="submit">
        Търси
      </button>
    </form>
  )
}
