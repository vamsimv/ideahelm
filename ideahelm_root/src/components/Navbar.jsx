import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const NAV_LINKS = [
  { num: '01', label: 'Home',               path: '/' },
  { num: '02', label: 'About Us',           path: '/about' },
  { num: '03', label: 'Our Programs',       path: '/programs' },
  { num: '04', label: 'Contact Us',         path: '/contact' },
  { num: '05', label: 'Privacy Policy',     path: '/privacy' },
  { num: '06', label: 'Terms & Conditions', path: '/terms' },
]

export default function Navbar() {
  const [open, setOpen]       = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navigate  = useNavigate()
  const location  = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu on route change
  useEffect(() => { setOpen(false) }, [location.pathname])

  // Prevent body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const go = path => { navigate(path); setOpen(false) }

  return (
    <>
      {/* ── Top Bar ── */}
      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 900,
        height: 60,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 clamp(20px, 4vw, 40px)',
        background: scrolled ? 'rgba(9,12,20,0.96)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
        transition: 'background 0.3s, border-color 0.3s',
      }}>
        {/* Hamburger */}
        <button
          onClick={() => setOpen(v => !v)}
          aria-label="Toggle menu"
          style={{ background: 'none', border: 'none', padding: 6, display: 'flex', flexDirection: 'column', gap: 5, cursor: 'pointer' }}
        >
          {[0,1,2].map(i => (
            <span key={i} style={{
              display: 'block', width: 22, height: 2,
              background: 'rgba(255,255,255,0.82)', borderRadius: 2,
              transition: 'transform 0.3s, opacity 0.3s',
              transform: open
                ? i === 0 ? 'rotate(45deg) translate(5px,5px)'
                : i === 2 ? 'rotate(-45deg) translate(5px,-5px)'
                : 'scaleX(0)'
                : 'none',
              opacity: open && i === 1 ? 0 : 1,
            }} />
          ))}
        </button>

        {/* Logo */}
        <div
          onClick={() => go('/')}
          style={{ fontSize: 22, fontWeight: 900, letterSpacing: '-0.5px', cursor: 'pointer', userSelect: 'none' }}
        >
          <span style={{ color: '#fff' }}>Idea</span>
          <span style={{ color: 'var(--cyan)' }}>Helm</span>
        </div>
      </header>

      {/* ── Fullscreen Menu Overlay ── */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 800,
        background: 'var(--bg)',
        display: 'flex', flexDirection: 'column',
        padding: 'clamp(20px,4vw,32px)',
        transform: open ? 'translateX(0)' : 'translateX(-100%)',
        transition: 'transform 0.35s cubic-bezier(0.4,0,0.2,1)',
        overflowY: 'auto',
      }}>
        {/* Close button placeholder (hamburger handles it) */}
        <div style={{ height: 60, display: 'flex', alignItems: 'center' }}>
          <button
            onClick={() => setOpen(false)}
            style={{
              width: 44, height: 44,
              border: '1px solid rgba(0,200,255,0.35)',
              borderRadius: 10,
              background: 'rgba(0,200,255,0.06)',
              color: 'var(--cyan)', fontSize: 20,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
            }}
          >✕</button>
        </div>

        <nav style={{ flex: 1, paddingTop: 24 }}>
          <ul style={{ listStyle: 'none' }}>
            {NAV_LINKS.map(({ num, label, path }) => {
              const active = location.pathname === path
              return (
                <li key={path} style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                  <button
                    onClick={() => go(path)}
                    style={{
                      width: '100%', background: 'none', border: 'none',
                      display: 'flex', alignItems: 'center', gap: 24,
                      padding: '20px 0', cursor: 'pointer', textAlign: 'left',
                    }}
                  >
                    <span style={{ fontSize: 12, color: active ? 'var(--cyan)' : 'var(--muted)', fontWeight: 600, minWidth: 24 }}>{num}</span>
                    <span style={{
                      fontSize: 'clamp(22px, 4vw, 32px)',
                      fontWeight: 800,
                      color: active ? 'var(--cyan)' : 'rgba(255,255,255,0.88)',
                      letterSpacing: '-0.5px',
                      transition: 'color 0.2s',
                    }}>{label}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Footer in menu */}
        <p style={{ fontSize: 12, color: 'var(--muted)', paddingTop: 24 }}>© 2026 IdeaHelm. All rights reserved.</p>
      </div>
    </>
  )
}
