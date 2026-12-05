import { useEffect, useState } from 'react'

// කුඩා router එකක් (අමතර library අවශ්‍ය නැහැ)
const useHash = typeof __HASH_ROUTER__ !== 'undefined'
const read = () => (useHash ? window.location.hash.slice(1) : window.location.pathname).replace(/\/+$/, '') || '/'

export function usePath() {
  const [path, setPath] = useState(read)
  useEffect(() => {
    const update = () => setPath(read())
    const event = useHash ? 'hashchange' : 'popstate'
    window.addEventListener(event, update)
    return () => window.removeEventListener(event, update)
  }, [])
  return path
}

export function navigate(to) {
  if (useHash) window.location.hash = to
  else {
    window.history.pushState({}, '', to)
    window.dispatchEvent(new PopStateEvent('popstate'))
  }
}

export function Link({ to, onClick, ...props }) {
  return (
    <a
      {...props}
      href={useHash ? `#${to}` : to}
      onClick={(e) => {
        onClick?.(e)
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        navigate(to)
      }}
    />
  )
}
