import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function MainLayout({ path, children }) {
  return (
    <>
      <Navbar />
      <main className={path === '/' || path.startsWith('/portfolio/') ? '' : 'pt-24'}>{children}</main>
      <Footer />
    </>
  )
}
