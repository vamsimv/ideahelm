import { useNavigate } from 'react-router-dom'
const G = { background:'linear-gradient(90deg,#00c8ff,#7b5cf6)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }

export default function About() {
  const navigate = useNavigate()
  return (
    <main style={{ background:'var(--bg)', minHeight:'100vh', paddingTop:60 }}>
      <section style={{ padding:'clamp(60px,8vw,100px) clamp(24px,8vw,100px)', textAlign:'center', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:0, left:'50%', transform:'translateX(-50%)', width:'60vw', height:'50vh', background:'radial-gradient(ellipse, rgba(123,92,246,0.10) 0%, transparent 65%)', pointerEvents:'none' }} />
        <p style={{ fontSize:11, fontWeight:600, letterSpacing:'0.15em', textTransform:'uppercase', color:'var(--cyan)', marginBottom:16 }}>About Us</p>
        <h1 style={{ fontWeight:900, fontSize:'clamp(36px,6vw,70px)', letterSpacing:'-3px', lineHeight:1.0, marginBottom:24 }}>
          <span style={{ color:'#fff' }}>We Exist to Help<br/>Ideas Find Their </span>
          <span style={G}>Direction</span>
        </h1>
        <p style={{ fontSize:'clamp(15px,1.5vw,18px)', color:'var(--muted)', lineHeight:1.8, maxWidth:640, margin:'0 auto' }}>
          IdeaHelm was born from a simple belief — brilliant ideas deserve the right environment to grow. We built the community platform that we wished existed when we were starting out.
        </p>
      </section>

      {/* Mission */}
      <section style={{ padding:'clamp(40px,6vw,80px) clamp(24px,8vw,100px)', background:'var(--bg2)' }}>
        <div style={{ maxWidth:780, margin:'0 auto' }}>
          <p style={{ fontSize:11, fontWeight:600, letterSpacing:'0.15em', textTransform:'uppercase', color:'var(--cyan)', marginBottom:16 }}>Our Mission</p>
          <h2 style={{ fontWeight:900, fontSize:'clamp(28px,4vw,48px)', letterSpacing:'-2px', lineHeight:1.1, color:'#fff', marginBottom:24 }}>
            A Platform Built on <span style={G}>Collaboration</span>
          </h2>
          <p style={{ fontSize:'clamp(14px,1.5vw,17px)', color:'var(--muted)', lineHeight:1.85, marginBottom:20 }}>
            IdeaHelm is an online community for startup enthusiasts and software job aspirants. We bring together driven individuals who want to connect, collaborate, and build meaningful things together.
          </p>
          <p style={{ fontSize:'clamp(14px,1.5vw,17px)', color:'var(--muted)', lineHeight:1.85 }}>
            We are an early-stage platform focused entirely on guidance, community, and collaboration. No promises, no hype — just real people building real things together.
          </p>
        </div>
      </section>

      {/* Values */}
      <section style={{ padding:'clamp(60px,8vw,100px) clamp(24px,8vw,100px)' }}>
        <p style={{ fontSize:11, fontWeight:600, letterSpacing:'0.15em', textTransform:'uppercase', color:'var(--cyan)', marginBottom:16 }}>What We Stand For</p>
        <h2 style={{ fontWeight:900, fontSize:'clamp(28px,4vw,48px)', letterSpacing:'-2px', lineHeight:1.1, color:'#fff', marginBottom:48 }}>
          Our <span style={G}>Core Values</span>
        </h2>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))', gap:16 }}>
          {[
            { icon:'🤝', title:'Collaboration Over Competition', desc:"We believe the best outcomes happen when people work together. IdeaHelm is built on the idea that everyone wins more when they collaborate." },
            { icon:'🚀', title:'Action Over Perfection', desc:"Ideas only become real through execution. We encourage members to start, iterate, and learn — not wait for the perfect moment that never comes." },
            { icon:'🌱', title:'Growth Through Community', desc:'The fastest way to grow is to surround yourself with people on the same journey. Every member makes the community stronger.' },
            { icon:'🎯', title:'Guidance Without Gatekeeping', desc:'We remove the barriers that stop brilliant people from building great things. Good guidance should be accessible to everyone.' },
          ].map(v => (
            <div key={v.title} style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:16, padding:'28px 24px' }}>
              <div style={{ fontSize:28, marginBottom:16 }}>{v.icon}</div>
              <h3 style={{ fontSize:17, fontWeight:700, color:'#fff', marginBottom:10 }}>{v.title}</h3>
              <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7 }}>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding:'clamp(60px,8vw,100px) 24px', textAlign:'center', background:'var(--bg2)' }}>
        <h2 style={{ fontWeight:900, fontSize:'clamp(28px,4vw,48px)', letterSpacing:'-2px', color:'#fff', marginBottom:16 }}>
          Ready to <span style={G}>Join Us?</span>
        </h2>
        <p style={{ fontSize:'clamp(14px,1.5vw,17px)', color:'var(--muted)', marginBottom:36, maxWidth:480, margin:'0 auto 36px' }}>
          Explore our programs and find the right path for your goals.
        </p>
        <button onClick={() => navigate('/programs')}
          style={{ background:'linear-gradient(90deg,#00c8ff,#9945f5)', border:'none', borderRadius:10, padding:'15px 36px', fontSize:17, fontWeight:700, color:'#fff', WebkitTextFillColor:'#fff', cursor:'pointer' }}>
          Explore Programs →
        </button>
      </section>
    </main>
  )
}
