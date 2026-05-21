import { useState } from 'react'
const G = { background:'linear-gradient(90deg,#00c8ff,#7b5cf6)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }
const inp = { width:'100%', background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.10)', borderRadius:10, padding:'13px 16px', fontSize:15, color:'#fff', outline:'none', fontFamily:'Inter,sans-serif', transition:'border-color 0.2s' }

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name:'', email:'', subject:'', message:'' })
  const ch = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  const submit = e => { e.preventDefault(); setSent(true) }

  return (
    <main style={{ background:'var(--bg)', minHeight:'100vh', paddingTop:60 }}>
      <section style={{ padding:'clamp(60px,8vw,100px) clamp(24px,8vw,100px)' }}>
        <div style={{ maxWidth:980, margin:'0 auto' }}>
          <p style={{ fontSize:11, fontWeight:600, letterSpacing:'0.15em', textTransform:'uppercase', color:'var(--cyan)', marginBottom:16 }}>Get In Touch</p>
          <h1 style={{ fontWeight:900, fontSize:'clamp(36px,5vw,64px)', letterSpacing:'-3px', lineHeight:1.0, marginBottom:48 }}>
            <span style={{ color:'#fff' }}>Let's </span><span style={G}>Connect</span>
          </h1>

          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:48, alignItems:'start' }}>
            {/* Info */}
            <div>
              <h2 style={{ fontSize:22, fontWeight:800, color:'#fff', marginBottom:24 }}>Contact Information</h2>
              {[
                { icon:'📧', label:'Email', value:'hello@ideahelm.com' },
                { icon:'📍', label:'Location', value:'India' },
                { icon:'⏱', label:'Response Time', value:'Within 24 hours' },
              ].map(i => (
                <div key={i.label} style={{ display:'flex', gap:14, marginBottom:24, alignItems:'flex-start' }}>
                  <div style={{ width:40, height:40, borderRadius:10, background:'rgba(0,200,255,0.08)', border:'1px solid rgba(0,200,255,0.15)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:18, flexShrink:0 }}>{i.icon}</div>
                  <div>
                    <p style={{ fontSize:11, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:3 }}>{i.label}</p>
                    <p style={{ fontSize:15, color:'#fff' }}>{i.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Form */}
            <div style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:16, padding:'clamp(24px,4vw,40px)' }}>
              {sent ? (
                <div style={{ textAlign:'center', padding:'32px 0' }}>
                  <div style={{ fontSize:48, marginBottom:16 }}>✅</div>
                  <h3 style={{ fontSize:22, fontWeight:800, color:'#fff', marginBottom:10 }}>Message Sent!</h3>
                  <p style={{ color:'var(--muted)' }}>We'll get back to you within 24 hours.</p>
                  <button onClick={() => { setSent(false); setForm({ name:'', email:'', subject:'', message:'' }) }}
                    style={{ marginTop:24, background:'none', border:'1px solid var(--border2)', borderRadius:8, padding:'10px 20px', color:'var(--muted)', cursor:'pointer', fontFamily:'Inter,sans-serif', fontSize:14 }}>
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} style={{ display:'flex', flexDirection:'column', gap:18 }}>
                  <h2 style={{ fontSize:20, fontWeight:800, color:'#fff', marginBottom:8 }}>Send a Message</h2>
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
                    <div>
                      <label style={{ fontSize:12, color:'var(--muted)', display:'block', marginBottom:7, textTransform:'uppercase', letterSpacing:'0.06em' }}>Name *</label>
                      <input name="name" required value={form.name} onChange={ch} style={inp} placeholder="Your name" onFocus={e=>e.target.style.borderColor='var(--cyan)'} onBlur={e=>e.target.style.borderColor='rgba(255,255,255,0.10)'} />
                    </div>
                    <div>
                      <label style={{ fontSize:12, color:'var(--muted)', display:'block', marginBottom:7, textTransform:'uppercase', letterSpacing:'0.06em' }}>Email *</label>
                      <input name="email" type="email" required value={form.email} onChange={ch} style={inp} placeholder="you@email.com" onFocus={e=>e.target.style.borderColor='var(--cyan)'} onBlur={e=>e.target.style.borderColor='rgba(255,255,255,0.10)'} />
                    </div>
                  </div>
                  <div>
                    <label style={{ fontSize:12, color:'var(--muted)', display:'block', marginBottom:7, textTransform:'uppercase', letterSpacing:'0.06em' }}>Subject</label>
                    <input name="subject" value={form.subject} onChange={ch} style={inp} placeholder="What's this about?" onFocus={e=>e.target.style.borderColor='var(--cyan)'} onBlur={e=>e.target.style.borderColor='rgba(255,255,255,0.10)'} />
                  </div>
                  <div>
                    <label style={{ fontSize:12, color:'var(--muted)', display:'block', marginBottom:7, textTransform:'uppercase', letterSpacing:'0.06em' }}>Message *</label>
                    <textarea name="message" required value={form.message} onChange={ch} rows={5} style={{ ...inp, resize:'vertical', lineHeight:1.6 }} placeholder="Tell us more…" onFocus={e=>e.target.style.borderColor='var(--cyan)'} onBlur={e=>e.target.style.borderColor='rgba(255,255,255,0.10)'} />
                  </div>
                  <button type="submit" style={{ background:'linear-gradient(90deg,#00c8ff,#9945f5)', border:'none', borderRadius:10, padding:'15px', fontSize:16, fontWeight:700, color:'#fff', WebkitTextFillColor:'#fff', cursor:'pointer' }}>
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
