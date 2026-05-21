import { useNavigate } from 'react-router-dom'

const LINKS = [
  { label: 'About',    path: '/about' },
  { label: 'Programs', path: '/programs' },
  { label: 'Contact',  path: '/contact' },
  { label: 'Privacy',  path: '/privacy' },
  { label: 'Terms',    path: '/terms' },
]

export default function Footer() {
  const navigate = useNavigate()
  return (
    <footer style={{
      background: 'var(--bg2)',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Ghost watermark */}
      <div aria-hidden style={{
        position: 'absolute', inset: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        overflow: 'hidden', pointerEvents: 'none', userSelect: 'none',
      }}>
        <span style={{
          fontSize: 'clamp(80px,18vw,200px)', fontWeight: 900,
          color: 'rgba(255,255,255,0.025)', letterSpacing: '-4px', whiteSpace: 'nowrap',
        }}>IdeaHelm</span>
      </div>

      {/* Main */}
      <div style={{
        position: 'relative',
        maxWidth: 1200, margin: '0 auto',
        padding: 'clamp(40px,6vw,60px) clamp(20px,4vw,40px) 0',
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
        flexWrap: 'wrap', gap: 32,
      }}>
        {/* Logo + tagline */}
        <div>
          <div
            onClick={() => navigate('/')}
            style={{ fontSize: 24, fontWeight: 900, letterSpacing: '-0.5px', cursor: 'pointer', marginBottom: 8 }}
          >
            <span style={{ color: '#fff' }}>Idea</span>
            <span style={{ color: 'var(--cyan)' }}>Helm</span>
          </div>
          <p style={{ fontSize: 13, color: 'var(--muted)', maxWidth: 220, lineHeight: 1.6 }}>
            Navigate. Collaborate. Build. Launch.
          </p>
        </div>

        {/* Nav links */}
        <nav style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 32px' }}>
          {LINKS.map(l => (
            <button key={l.path} onClick={() => navigate(l.path)}
              style={{ background: 'none', border: 'none', fontSize: 14, color: 'var(--muted)', cursor: 'pointer', padding: 0, transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = '#fff'}
              onMouseLeave={e => e.target.style.color = 'var(--muted)'}
            >{l.label}</button>
          ))}
        </nav>
      </div>

      {/* Bottom bar */}
      <div style={{
        position: 'relative',
        maxWidth: 1200, margin: '0 auto',
        padding: 'clamp(20px,3vw,32px) clamp(20px,4vw,40px)',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        marginTop: 40,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: 16,
      }}>
        <span style={{ fontSize: 12, color: 'var(--muted)' }}>© 2026 IdeaHelm. All rights reserved.</span>
        <div style={{ display: 'flex', gap: 8 }}>
          {[['X','https://x.com'],['Li','https://linkedin.com'],['Gh','https://github.com']].map(([l,h]) => (
            <a key={l} href={h} target="_blank" rel="noopener noreferrer"
              style={{
                width: 34, height: 34, borderRadius: 8,
                border: '1px solid rgba(255,255,255,0.10)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontWeight: 700, color: 'var(--muted)',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor='var(--cyan)'; e.currentTarget.style.color='var(--cyan)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(255,255,255,0.10)'; e.currentTarget.style.color='var(--muted)' }}
            >{l}</a>
          ))}
        </div>
      </div>
    </footer>
  )
}
