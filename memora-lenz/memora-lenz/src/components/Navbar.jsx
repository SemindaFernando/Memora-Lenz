import { useEffect, useState } from 'react'
import { Link, usePath } from '../hooks/useRouter'
import { useTheme } from '../hooks/useTheme'
import { site } from '../data/site'
import Logo from './Logo'

const links = [['/', 'Home'], ['/portfolio', 'Portfolio'], ['/about', 'About'], ['/services', 'Services'], ['/videography', 'Videography'], ['/contact', 'Contact']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [theme, toggleTheme] = useTheme()
  const path = usePath()
  useEffect(() => {
    setOpen(false)
  }, [path])
  const isActive = (to) => (to === '/' ? path === '/' : path.startsWith(to))
  const dark = theme === 'dark'

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-40 px-3 sm:top-5">
      <nav className="pointer-events-auto relative mx-auto flex h-15 w-full max-w-6xl items-center gap-2 rounded-full border border-forest/15 bg-paper/85 pl-5 pr-2 shadow-lg shadow-black/20 backdrop-blur-md lg:w-fit lg:gap-6">
        <Link to="/" className="mr-auto flex items-center gap-2 whitespace-nowrap font-serif text-sm font-semibold uppercase tracking-[0.04em] sm:text-lg sm:tracking-[0.08em]">
          <Logo className="h-8 w-8 object-contain" />
          <span className="lg:sr-only xl:not-sr-only">{site.name}</span>
        </Link>
        <ul id="menu" className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-17 flex-col gap-1 rounded-3xl border border-forest/15 bg-paper p-3 shadow-lg lg:static lg:flex lg:flex-row lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}>
          {links.map(([to, label]) => (
            <li key={to}>
              <Link to={to} onClick={() => setOpen(false)} aria-current={isActive(to) ? 'page' : undefined}
                className={`block rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors ${isActive(to) ? 'bg-forest text-paper' : 'hover:bg-forest/10'}`}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <button onClick={toggleTheme} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title={dark ? 'Light mode' : 'Dark mode'}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-forest/20 hover:bg-forest/10">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {dark
              ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.500 17.500 19 19M19 5l-1.500 1.500M6.500 17.500 5 19" /></>
              : <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.500 0 1 0 10.500 10.500Z" />}
          </svg>
        </button>
        <button className="h-11 shrink-0 rounded-full bg-forest px-3 text-[10px] uppercase tracking-[0.1em] sm:px-4 sm:text-[11px] text-paper lg:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </nav>
    </header>
  )
}
