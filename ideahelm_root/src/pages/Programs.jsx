import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

// ── EXACT CONTENT FROM SCREENSHOTS ──────────────────────────────────
const PROGRAMS = [
  {
    id: '1',
    title: 'Startup Launchpad Program',
    cardDesc: 'Alone we build ideas. Together, we build impact.',
    banner: '/banners/startup-launchpad.png',
  },
  {
    id: '2',
    title: 'Career Kickstart Program',
    cardDesc: 'Start early. Build real skills. Land the job you deserve.',
    banner: '/banners/career-kickstart.png',
  },
  {
    id: '3',
    title: 'English Communication & Career Readiness Program',
    cardDesc: 'Speak with confidence. Grow with purpose.',
    banner: '/banners/english-communication.png',
  },
  {
    id: '4',
    title: 'Value Loop Program',
    cardDesc: 'Spend once. Benefit twice.',
    banner: '/banners/value-loop.png',
  },
]

export default function Programs() {
  const navigate = useNavigate()

  return (
    <main style={{ background: '#090c14', minHeight: '100vh', paddingTop: 60 }}>

      {/* ══════════════════════════════════════════
          SECTION 1 — WHAT WE OFFER / OUR PROGRAMS
          Centered, "WHAT WE OFFER" label, big heading,
          subtitle, then WHY ENROLL section
      ══════════════════════════════════════════ */}
      <section style={{
        textAlign: 'center',
        padding: 'clamp(60px,8vw,100px) clamp(24px,8vw,200px) 80px',
      }}>

        {/* WHAT WE OFFER label */}
        <p style={{
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: '#00c8ff',
          marginBottom: 20,
        }}>
          What We Offer
        </p>

        {/* Our Programs heading — "Our" white, "Programs" cyan-to-purple gradient */}
        <h1 style={{
          fontWeight: 900,
          fontSize: 'clamp(52px, 7vw, 88px)',
          letterSpacing: '-3px',
          lineHeight: 1.0,
          marginBottom: 28,
        }}>
          <span style={{ color: '#ffffff' }}>Our </span>
          <span style={{
            background: 'linear-gradient(90deg, #00c8ff 0%, #7b5cf6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>Programs</span>
        </h1>

        {/* Subtitle */}
        <p style={{
          fontSize: 'clamp(16px, 1.5vw, 18px)',
          color: '#6b7a99',
          lineHeight: 1.7,
          maxWidth: 560,
          margin: '0 auto 80px',
        }}>
          Structured pathways designed to move you from where you are to where you want to be.
        </p>

        {/* WHY ENROLL label */}
        <p style={{
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: '#00c8ff',
          marginBottom: 20,
        }}>
          Why Enroll
        </p>

        {/* Invest in Yourself heading — white + cyan-purple gradient */}
        <h2 style={{
          fontWeight: 900,
          fontSize: 'clamp(36px, 5vw, 64px)',
          letterSpacing: '-2px',
          lineHeight: 1.1,
          marginBottom: 40,
          maxWidth: 740,
          margin: '0 auto 40px',
        }}>
          <span style={{ color: '#ffffff' }}>Invest in Yourself. </span>
          <span style={{
            background: 'linear-gradient(90deg, #00c8ff 0%, #7b5cf6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>Build Your Future.</span>
        </h2>

        {/* Two paragraphs — centered, muted color */}
        <p style={{
          fontSize: 'clamp(15px, 1.5vw, 17px)',
          color: '#6b7a99',
          lineHeight: 1.8,
          maxWidth: 680,
          margin: '0 auto 24px',
          textAlign: 'center',
        }}>
          In today's competitive world, the difference between those who succeed and those who don't often comes down to one thing — the right guidance at the right time. Enrolling in our structured programs gives you access to proven frameworks, real-world mentorship, and a community of driven individuals who hold each other accountable.
        </p>
        <p style={{
          fontSize: 'clamp(15px, 1.5vw, 17px)',
          color: '#6b7a99',
          lineHeight: 1.8,
          maxWidth: 680,
          margin: '0 auto',
          textAlign: 'center',
        }}>
          Whether you're looking to launch a startup or land your dream software role, our programs are designed to compress years of trial and error into focused, actionable learning paths. Don't wait for the "right moment" — the right moment is now.
        </p>
      </section>


      {/* ══════════════════════════════════════════
          SECTION 2 — COMMUNITY PHOTO BANNER
          Wide card with dark overlay, photo bg,
          cyan label + white heading bottom-left
      ══════════════════════════════════════════ */}
      <section style={{
        padding: '0 clamp(24px, 8vw, 120px) 60px',
      }}>
        <div style={{
          borderRadius: 16,
          overflow: 'hidden',
          position: 'relative',
          height: 'clamp(260px, 28vw, 420px)',
          background: 'linear-gradient(135deg, #1a2a3a 0%, #0d1628 100%)',
          display: 'flex',
          alignItems: 'flex-end',
          padding: 'clamp(24px, 3vw, 40px)',
        }}>
          {/* Real community photo using Unsplash */}
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1400&q=80"
            alt="Community collaboration"
            style={{
              position: 'absolute', inset: 0,
              width: '100%', height: '100%',
              objectFit: 'cover', objectPosition: 'center',
            }}
          />
          {/* Dark overlay so text is readable */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to right, rgba(9,12,20,0.75) 0%, rgba(9,12,20,0.20) 70%)',
          }} />
          {/* Text — bottom left */}
          <div style={{ position: 'relative', zIndex: 2 }}>
            <p style={{
              fontSize: 11, fontWeight: 700,
              letterSpacing: '0.12em', textTransform: 'uppercase',
              color: '#00c8ff', marginBottom: 10,
            }}>IdeaHelm Programs</p>
            <h3 style={{
              fontWeight: 900,
              fontSize: 'clamp(24px, 3vw, 40px)',
              color: '#ffffff', lineHeight: 1.2,
              letterSpacing: '-1px',
            }}>
              Your Next Chapter<br />Starts Here
            </h3>
          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════
          SECTION 3 — BROWSE PROGRAMS heading
          Left-aligned, white + gradient
      ══════════════════════════════════════════ */}
      <div style={{
        padding: '0 clamp(24px, 8vw, 120px) 32px',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
        <h2 style={{
          fontWeight: 900,
          fontSize: 'clamp(28px, 3.5vw, 44px)',
          letterSpacing: '-1.5px',
          lineHeight: 1,
        }}>
          <span style={{ color: '#ffffff' }}>Browse </span>
          <span style={{
            background: 'linear-gradient(90deg, #00c8ff 0%, #7b5cf6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>Programs</span>
        </h2>
      </div>


      {/* ══════════════════════════════════════════
          SECTION 4 — PROGRAM CARDS GRID
          2-column grid, each card:
          - Top: banner image (exact uploaded images)
          - Bottom: dark bg, title, desc, "View Details →" button
          Card border-radius: 12px
          Image height: ~250px
          Cyan-to-purple gradient button
      ══════════════════════════════════════════ */}
      <section style={{
        padding: '40px clamp(24px, 8vw, 120px) 100px',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(420px, 1fr))',
          gap: 24,
        }}>
          {PROGRAMS.map(p => (
            <ProgramCard key={p.id} program={p} onClick={() => navigate(`/programs/${p.id}`)} />
          ))}
        </div>
      </section>

    </main>
  )
}

// ── PROGRAM CARD COMPONENT ──────────────────────────────────────────
function ProgramCard({ program: p, onClick }) {
  const [hovered, setHovered] = useState(false)

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#0f1628',
        border: `1px solid ${hovered ? 'rgba(0,200,255,0.25)' : 'rgba(255,255,255,0.07)'}`,
        borderRadius: 12,
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'border-color 0.2s, transform 0.25s',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
      }}
    >
      {/* ── Banner Image — exact uploaded image, full width ── */}
      <div style={{
        width: '100%',
        height: 250,
        overflow: 'hidden',
        position: 'relative',
        background: '#1a2040',
      }}>
        <img
          src={p.banner}
          alt={p.title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            display: 'block',
            transition: 'transform 0.35s',
            transform: hovered ? 'scale(1.03)' : 'scale(1)',
          }}
        />
      </div>

      {/* ── Card Body ── */}
      <div style={{ padding: '24px 28px 28px' }}>
        {/* Title */}
        <h3 style={{
          fontWeight: 800,
          fontSize: 'clamp(17px, 1.8vw, 20px)',
          color: '#ffffff',
          marginBottom: 10,
          letterSpacing: '-0.3px',
          lineHeight: 1.3,
        }}>
          {p.title}
        </h3>

        {/* Description */}
        <p style={{
          fontSize: 14,
          color: '#6b7a99',
          lineHeight: 1.65,
          marginBottom: 22,
        }}>
          {p.cardDesc}
        </p>

        {/* View Details button — cyan to purple gradient, rounded */}
        <button
          onClick={onClick}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: 'linear-gradient(90deg, #00c8ff 0%, #7b5cf6 100%)',
            border: 'none',
            borderRadius: 8,
            padding: '11px 22px',
            fontSize: 14,
            fontWeight: 700,
            color: '#ffffff',
            WebkitTextFillColor: '#ffffff',
            cursor: 'pointer',
            letterSpacing: '-0.1px',
          }}
        >
          View Details →
        </button>
      </div>
    </article>
  )
}
