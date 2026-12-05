import { useEffect } from 'react'
import { usePath } from './hooks/useRouter'
import Loader from './components/Loader'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import Portfolio from './pages/Portfolio'
import About from './pages/About'
import Services from './pages/Services'
import Videography from './pages/Videography'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import Events from './pages/categories/Events'
import Concerts from './pages/categories/Concerts'
import Graduation from './pages/categories/Graduation'
import Portraits from './pages/categories/Portraits'
import Creative from './pages/categories/Creative'

const routes = {
  '/': Home,
  '/portfolio': Portfolio,
  '/portfolio/events': Events,
  '/portfolio/concerts': Concerts,
  '/portfolio/graduation': Graduation,
  '/portfolio/portraits': Portraits,
  '/portfolio/creative': Creative,
  '/about': About,
  '/services': Services,
  '/videography': Videography,
  '/contact': Contact,
}

export default function App() {
  const path = usePath()
  const Page = routes[path] || NotFound
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [path])
  return (
    <>
      <Loader />
      <MainLayout path={path}><Page key={path} /></MainLayout>
    </>
  )
}
