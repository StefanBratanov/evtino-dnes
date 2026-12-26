import { useCallback, useEffect, useState } from 'react'

/** A value kept in the browser between visits. */
export function useStored(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key)
      return stored == null ? initial : JSON.parse(stored)
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Private mode or a full storage: the value lives until the page closes.
    }
  }, [key, value])
  return [value, setValue]
}

/** Runs a request and tracks its result; retry runs it again. */
export function useAsync(request, deps) {
  const [state, setState] = useState({ loading: true })
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    let current = true
    setState({ loading: true })
    request().then(
      data => current && setState({ data }),
      error => current && setState({ error }),
    )
    return () => {
      current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, attempt])
  const retry = useCallback(() => setAttempt(value => value + 1), [])
  return { ...state, retry }
}

/** The page shown, from the address after #: #/k/cheese/1, #/search?q=..., #/list, #/shops. */
export function useRoute() {
  const read = () => {
    const [path, query = ''] = window.location.hash.replace(/^#/, '').split('?')
    return { parts: path.split('/').filter(Boolean), params: new URLSearchParams(query) }
  }
  const [route, setRoute] = useState(read)
  useEffect(() => {
    const onChange = () => {
      setRoute(read())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

export const go = path => {
  window.location.hash = path
}
