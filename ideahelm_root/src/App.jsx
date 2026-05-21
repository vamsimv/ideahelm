import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar       from './components/Navbar.jsx'
import Footer       from './components/Footer.jsx'
import Home         from './pages/Home.jsx'
import About        from './pages/About.jsx'
import Programs     from './pages/Programs.jsx'
import ProgramDetail from './pages/ProgramDetail.jsx'
import Contact      from './pages/Contact.jsx'
import Privacy      from './pages/Privacy.jsx'
import Terms        from './pages/Terms.jsx'
import Admin        from './pages/Admin.jsx'
import NotFound     from './pages/NotFound.jsx'

// Scroll to top on every route change
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [pathname])
  return null
}

function Layout({ children }) {
  const { pathname } = useLocation()
  const hideFooter = pathname === '/admin'
  return (
    <div style={{ display:'flex', flexDirection:'column', minHeight:'100vh' }}>
      <Navbar />
      <div style={{ flex: 1 }}>
        {children}
      </div>
      {!hideFooter && <Footer />}
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/"               element={<Home />} />
          <Route path="/about"          element={<About />} />
          <Route path="/programs"       element={<Programs />} />
          <Route path="/programs/:id"   element={<ProgramDetail />} />
          <Route path="/contact"        element={<Contact />} />
          <Route path="/privacy"        element={<Privacy />} />
          <Route path="/terms"          element={<Terms />} />
          <Route path="/admin"          element={<Admin />} />
          <Route path="*"               element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
