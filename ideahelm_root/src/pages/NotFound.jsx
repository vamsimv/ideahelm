import { useNavigate } from 'react-router-dom'
const G = { background:'linear-gradient(90deg,#00c8ff,#7b5cf6)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }

export default function NotFound() {
  const navigate = useNavigate()
  return (
    <main style={{ background:'var(--bg)', minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', textAlign:'center', padding:24 }}>
      <div>
        <p style={{ fontSize:'clamp(80px,15vw,140px)', fontWeight:900, lineHeight:1, ...G }}>404</p>
        <h1 style={{ fontWeight:900, fontSize:'clamp(24px,4vw,40px)', color:'#fff', letterSpacing:'-1px', margin:'16px 0 12px' }}>Page Not Found</h1>
        <p style={{ color:'var(--muted)', fontSize:16, marginBottom:40, maxWidth:400, margin:'0 auto 40px' }}>
          The page you're looking for doesn't exist or has been moved.
        </p>
        <button onClick={() => navigate('/')} style={{ background:'linear-gradient(90deg,#00c8ff,#9945f5)', border:'none', borderRadius:10, padding:'14px 32px', fontSize:16, fontWeight:700, color:'#fff', WebkitTextFillColor:'#fff', cursor:'pointer' }}>
          Go Home
        </button>
      </div>
    </main>
  )
}
