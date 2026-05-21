import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getProgramById } from '../data/programs'

export default function ProgramDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [p, setP] = useState(null)

  useEffect(() => {
    const prog = getProgramById(id)
    if (!prog) navigate('/programs')
    else setP(prog)
  }, [id])

  if (!p) return (
    <div style={{ minHeight:'100vh', background:'#090c14', display:'flex', alignItems:'center', justifyContent:'center' }}>
      <p style={{ color:'#6b7a99' }}>Loading…</p>
    </div>
  )

  return (
    <main style={{ background:'#090c14', minHeight:'100vh', paddingTop:60 }}>

      {/* ── BANNER IMAGE ── */}
      <div style={{ padding:'clamp(24px,4vw,40px) clamp(24px,8vw,120px) 0' }}>
        <div style={{
          borderRadius:16, overflow:'hidden',
          height:'clamp(240px,32vw,440px)',
          position:'relative',
          background:'#0f1628',
        }}>
          <img
            src={p.banner}
            alt={p.title}
            style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'center', display:'block' }}
          />
        </div>
      </div>

      {/* ── CONTENT ── */}
      <div style={{ maxWidth:860, margin:'0 auto', padding:'clamp(36px,5vw,64px) clamp(24px,5vw,40px) 80px' }}>

        {/* Back */}
        <button onClick={() => navigate('/programs')}
          style={{ background:'none', border:'none', color:'#00c8ff', fontSize:14, cursor:'pointer', marginBottom:28, display:'flex', alignItems:'center', gap:6, padding:0, fontFamily:'Inter,sans-serif' }}>
          ← Back to Programs
        </button>

        {/* Title */}
        <h1 style={{ fontWeight:900, fontSize:'clamp(28px,4.5vw,52px)', letterSpacing:'-2px', color:'#fff', marginBottom:12, lineHeight:1.1 }}>{p.title}</h1>
        <p style={{ fontFamily:'Courier New,monospace', fontSize:14, fontStyle:'italic', color:'rgba(0,195,218,0.55)', marginBottom:52 }}>{p.tagline}</p>

        {/* About */}
        {p.about?.length > 0 && (
          <Section title="About the Program">
            {p.about.map((t,i) => (
              <p key={i} style={{ fontSize:'clamp(14px,1.4vw,16px)', color:'#6b7a99', lineHeight:1.85, marginBottom:i < p.about.length-1 ? 20 : 0 }}>{t}</p>
            ))}
          </Section>
        )}

        {/* Who Can Enroll */}
        {p.whoCanEnroll?.length > 0 && (
          <Section title="Who Can Enroll">
            <p style={{ fontSize:'clamp(14px,1.4vw,16px)', color:'#6b7a99', lineHeight:1.8, marginBottom:16 }}>
              The program is open to anyone passionate about growth and impact, including:
            </p>
            <BulletList items={p.whoCanEnroll} color="#00c8ff" />
          </Section>
        )}

        {/* What You Get */}
        {p.whatYouGet?.length > 0 && (
          <Section title="What You Get">
            <BulletList items={p.whatYouGet} color="#7b5cf6" />
          </Section>
        )}

        {/* ENROLL NOW */}
        <div style={{ borderTop:'1px solid rgba(255,255,255,0.07)', paddingTop:52, marginTop:52, textAlign:'center' }}>
          <p style={{ fontSize:16, color:'#6b7a99', marginBottom:28, lineHeight:1.7 }}>
            Ready to take the first step? Click below to enroll — it takes less than 2 minutes.
          </p>
          <a
            href={p.googleFormUrl || '#'}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display:'inline-flex', alignItems:'center', gap:10,
              background:'linear-gradient(90deg,#00c8ff,#9945f5)',
              borderRadius:12, padding:'18px 52px',
              fontSize:'clamp(17px,2vw,21px)', fontWeight:800,
              color:'#fff', WebkitTextFillColor:'#fff',
              textDecoration:'none', letterSpacing:'-0.3px',
            }}
          >
            Enroll Now →
          </a>
        </div>
      </div>
    </main>
  )
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom:48 }}>
      <h2 style={{ fontSize:'clamp(18px,2vw,22px)', fontWeight:800, color:'#00c8ff', marginBottom:16, letterSpacing:'-0.3px' }}>{title}</h2>
      {children}
    </div>
  )
}

function BulletList({ items, color }) {
  return (
    <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:12 }}>
      {items.map((item,i) => (
        <li key={i} style={{ display:'flex', alignItems:'flex-start', gap:12, fontSize:'clamp(14px,1.4vw,15px)', color:'#6b7a99', lineHeight:1.7 }}>
          <span style={{ color, marginTop:3, fontSize:10, flexShrink:0 }}>◆</span>
          {item}
        </li>
      ))}
    </ul>
  )
}
