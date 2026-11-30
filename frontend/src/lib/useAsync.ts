import { useEffect, useRef, useState } from 'react'

type AsyncState<T> = { data: T | undefined; loading: boolean; error: unknown }

/** Run an async loader whenever `key` changes. Ignores results from stale runs. */
export function useAsync<T>(key: string, load: () => Promise<T>): AsyncState<T> {
  const loader = useRef(load)
  useEffect(() => {
    loader.current = load
  })
  const [state, setState] = useState<AsyncState<T> & { key: string | null }>({
    data: undefined,
    loading: true,
    error: undefined,
    key: null,
  })

  useEffect(() => {
    let alive = true
    loader
      .current()
      .then((data) => alive && setState({ data, loading: false, error: undefined, key }))
      .catch((error: unknown) => alive && setState({ data: undefined, loading: false, error, key }))
    return () => {
      alive = false
    }
  }, [key])

  // While a new key is loading, report loading (and keep showing nothing stale)
  return state.key === key ? state : { data: undefined, loading: true, error: undefined }
}
