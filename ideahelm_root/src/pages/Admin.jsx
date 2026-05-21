import { useState, useEffect } from 'react'
import { getPrograms, addProgram, updateProgram, deleteProgram } from '../data/programs'

const ADMIN_PASSWORD = 'ideahelm2025' // ← Change this to your preferred password

const INP = { width:'100%', background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.10)', borderRadius:10, padding:'12px 14px', fontSize:14, color:'#fff', outline:'none', fontFamily:'Inter,sans-serif', transition:'border-color 0.2s' }
const fo = e => e.target.style.borderColor = 'var(--cyan)'
const bl = e => e.target.style.borderColor = 'rgba(255,255,255,0.10)'

const EMPTY = { title:'', tagline:'', bannerColor:'#1a3a6a', bannerLabel:'IDEAHELM PROGRAMS', bannerSub:'', bannerSteps:'', cardDesc:'', googleFormUrl:'', about:'', whoCanEnroll:'', whatYouGet:'' }

export default function Admin() {
  const [authed,    setAuthed]    = useState(false)
  const [pw,        setPw]        = useState('')
  const [pwErr,     setPwErr]     = useState(false)
  const [programs,  setPrograms]  = useState([])
  const [modal,     setModal]     = useState(false)
  const [editId,    setEditId]    = useState(null)
  const [form,      setForm]      = useState(EMPTY)
  const [delId,     setDelId]     = useState(null)
  const [tab,       setTab]       = useState('basic')

  useEffect(() => { if (authed) setPrograms(getPrograms()) }, [authed])

  const login = e => {
    e.preventDefault()
    if (pw === ADMIN_PASSWORD) { setAuthed(true); setPwErr(false) }
    else setPwErr(true)
  }

  const openAdd = () => { setForm(EMPTY); setEditId(null); setTab('basic'); setModal(true) }

  const openEdit = p => {
    setForm({
      title:       p.title || '',
      tagline:     p.tagline || '',
      bannerColor: p.bannerColor || '#1a3a6a',
      bannerLabel: p.bannerLabel || 'IDEAHELM PROGRAMS',
      bannerSub:   p.bannerSub || '',
      bannerSteps: p.bannerSteps || '',
      cardDesc:    p.cardDesc || '',
      googleFormUrl: p.googleFormUrl || '',
      about:       (p.about || []).join('\n\n'),
      whoCanEnroll:(p.whoCanEnroll || []).join('\n'),
      whatYouGet:  (p.whatYouGet || []).join('\n'),
    })
    setEditId(p.id); setTab('basic'); setModal(true)
  }

  const closeModal = () => { setModal(false); setEditId(null); setForm(EMPTY) }

  const handleSave = e => {
    e.preventDefault()
    const data = {
      ...form,
      about:        form.about.split('\n\n').map(s=>s.trim()).filter(Boolean),
      whoCanEnroll: form.whoCanEnroll.split('\n').map(s=>s.trim()).filter(Boolean),
      whatYouGet:   form.whatYouGet.split('\n').map(s=>s.trim()).filter(Boolean),
    }
    if (editId) setPrograms(updateProgram(editId, data))
    else        setPrograms(addProgram(data))
    closeModal()
  }

  const confirmDelete = () => { setPrograms(deleteProgram(delId)); setDelId(null) }

  const ch = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  /* ─── LOGIN SCREEN ─── */
  if (!authed) return (
    <div style={{ minHeight:'100vh', background:'var(--bg)', display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
      <div style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:20, padding:'48px clamp(24px,5vw,56px)', width:'100%', maxWidth:420, textAlign:'center' }}>
        <div style={{ fontSize:48, marginBottom:16 }}>🔐</div>
        <h1 style={{ fontWeight:900, fontSize:28, color:'#fff', marginBottom:8, letterSpacing:'-0.5px' }}>Admin Panel</h1>
        <p style={{ color:'var(--muted)', fontSize:14, marginBottom:32 }}>Enter your password to manage programs</p>
        <form onSubmit={login} style={{ display:'flex', flexDirection:'column', gap:14 }}>
          <input type="password" value={pw} onChange={e=>{setPw(e.target.value);setPwErr(false)}} placeholder="Password"
            style={{ ...INP, textAlign:'center', fontSize:18, letterSpacing:6, borderColor: pwErr?'#ef4444':'rgba(255,255,255,0.10)' }}
            onFocus={fo} onBlur={bl} />
          {pwErr && <p style={{ color:'#ef4444', fontSize:13 }}>Incorrect password. Try again.</p>}
          <button type="submit" style={{ background:'linear-gradient(90deg,#00c8ff,#9945f5)', border:'none', borderRadius:10, padding:15, fontSize:16, fontWeight:700, color:'#fff', WebkitTextFillColor:'#fff', cursor:'pointer' }}>
            Unlock
          </button>
        </form>
        <p style={{ fontSize:12, color:'var(--muted)', marginTop:24 }}>Default password: ideahelm2025</p>
      </div>
    </div>
  )

  /* ─── ADMIN DASHBOARD ─── */
  return (
    <div style={{ background:'var(--bg)', minHeight:'100vh', padding:'clamp(80px,8vw,100px) clamp(20px,4vw,48px) 60px' }}>

      {/* Header */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:40, flexWrap:'wrap', gap:16 }}>
        <div>
          <h1 style={{ fontWeight:900, fontSize:'clamp(28px,4vw,40px)', color:'#fff', letterSpacing:'-1px', marginBottom:4 }}>Manage Programs</h1>
          <p style={{ color:'var(--muted)', fontSize:14 }}>{programs.length} program{programs.length!==1?'s':''} · Changes save automatically</p>
        </div>
        <button onClick={openAdd} style={{ background:'linear-gradient(90deg,#00c8ff,#9945f5)', border:'none', borderRadius:10, padding:'13px 28px', fontSize:15, fontWeight:700, color:'#fff', WebkitTextFillColor:'#fff', cursor:'pointer' }}>
          + Add Program
        </button>
      </div>

      {/* Program list */}
      {programs.length === 0 ? (
        <div style={{ textAlign:'center', padding:'80px 0', color:'var(--muted)' }}>
          <p style={{ fontSize:18, marginBottom:12 }}>No programs yet.</p>
          <p>Click "Add Program" to create your first one.</p>
        </div>
      ) : (
        <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
          {programs.map(p => (
            <div key={p.id} style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:14, padding:'20px 24px', display:'flex', alignItems:'center', gap:18, flexWrap:'wrap' }}>
              {/* Colour swatch */}
              <div style={{ width:48, height:48, borderRadius:12, background:p.bannerColor||'#1a3a6a', flexShrink:0, border:'1px solid rgba(255,255,255,0.08)' }} />
              <div style={{ flex:1, minWidth:180 }}>
                <h3 style={{ fontWeight:800, fontSize:17, color:'#fff', marginBottom:3 }}>{p.title}</h3>
                <p style={{ color:'var(--muted)', fontSize:13, lineHeight:1.5 }}>{p.cardDesc}</p>
              </div>
              <div style={{ display:'flex', gap:8 }}>
                <button onClick={() => openEdit(p)} style={{ background:'rgba(0,200,255,0.09)', border:'1px solid rgba(0,200,255,0.20)', borderRadius:8, padding:'9px 18px', fontSize:13, fontWeight:600, color:'var(--cyan)', cursor:'pointer' }}>
                  Edit
                </button>
                <button onClick={() => setDelId(p.id)} style={{ background:'rgba(239,68,68,0.08)', border:'1px solid rgba(239,68,68,0.20)', borderRadius:8, padding:'9px 18px', fontSize:13, fontWeight:600, color:'#ef4444', cursor:'pointer' }}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ─── ADD / EDIT MODAL ─── */}
      {modal && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.88)', zIndex:999, display:'flex', alignItems:'flex-start', justifyContent:'center', padding:'24px 16px', overflowY:'auto', backdropFilter:'blur(8px)' }}>
          <div style={{ background:'#0d1225', border:'1px solid rgba(255,255,255,0.10)', borderRadius:20, padding:'clamp(24px,4vw,40px)', width:'100%', maxWidth:720, marginTop:16, marginBottom:24 }}>

            {/* Modal header */}
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:28 }}>
              <h2 style={{ fontWeight:900, fontSize:24, color:'#fff', letterSpacing:'-0.5px' }}>
                {editId ? 'Edit Program' : 'Add New Program'}
              </h2>
              <button onClick={closeModal} style={{ background:'none', border:'none', color:'var(--muted)', fontSize:22, cursor:'pointer', lineHeight:1 }}>✕</button>
            </div>

            {/* Tabs */}
            <div style={{ display:'flex', gap:4, marginBottom:28, background:'rgba(255,255,255,0.04)', borderRadius:10, padding:4 }}>
              {['basic','content','enroll'].map(t => (
                <button key={t} onClick={() => setTab(t)} style={{ flex:1, background: tab===t ? 'rgba(0,200,255,0.15)' : 'transparent', border: tab===t ? '1px solid rgba(0,200,255,0.3)' : '1px solid transparent', borderRadius:8, padding:'9px 8px', fontSize:13, fontWeight:600, color: tab===t ? 'var(--cyan)' : 'var(--muted)', cursor:'pointer', textTransform:'capitalize' }}>
                  {t === 'basic' ? '1. Basic Info' : t === 'content' ? '2. Content' : '3. Enroll'}
                </button>
              ))}
            </div>

            <form onSubmit={handleSave} style={{ display:'flex', flexDirection:'column', gap:18 }}>

              {/* TAB 1 — BASIC */}
              {tab === 'basic' && <>
                <F label="Program Title *"><input name="title" required value={form.title} onChange={ch} style={INP} placeholder="e.g. Startup Launchpad Program" onFocus={fo} onBlur={bl}/></F>
                <F label="Tagline *"><input name="tagline" required value={form.tagline} onChange={ch} style={INP} placeholder="Short inspiring tagline for the program" onFocus={fo} onBlur={bl}/></F>
                <F label="Card Description *"><input name="cardDesc" required value={form.cardDesc} onChange={ch} style={INP} placeholder="Short description shown on the program card" onFocus={fo} onBlur={bl}/></F>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
                  <F label="Banner Colour"><input name="bannerColor" type="color" value={form.bannerColor} onChange={ch} style={{ ...INP, height:46, padding:6, cursor:'pointer' }}/></F>
                  <F label="Banner Label"><input name="bannerLabel" value={form.bannerLabel} onChange={ch} style={INP} placeholder="IDEAHELM PROGRAMS" onFocus={fo} onBlur={bl}/></F>
                </div>
                <F label="Banner Subtitle"><input name="bannerSub" value={form.bannerSub} onChange={ch} style={INP} placeholder="e.g. COLLABORATE. LAUNCH. SUCCEED SOONER." onFocus={fo} onBlur={bl}/></F>
                <F label="Banner Steps"><input name="bannerSteps" value={form.bannerSteps} onChange={ch} style={INP} placeholder="e.g. SIGN UP → CONNECT → BUILD → LAUNCH" onFocus={fo} onBlur={bl}/></F>
              </>}

              {/* TAB 2 — CONTENT */}
              {tab === 'content' && <>
                <F label="About the Program * (separate paragraphs with a blank line)">
                  <textarea name="about" value={form.about} onChange={ch} rows={7} style={{ ...INP, resize:'vertical', lineHeight:1.65 }} placeholder={"Write your first paragraph here.\n\nWrite a second paragraph here."} onFocus={fo} onBlur={bl}/>
                </F>
                <F label="Who Can Enroll (one bullet point per line)">
                  <textarea name="whoCanEnroll" value={form.whoCanEnroll} onChange={ch} rows={5} style={{ ...INP, resize:'vertical', lineHeight:1.65 }} placeholder={"Aspiring entrepreneurs with an idea\nStudents and fresh graduates\nAnyone passionate about startups"} onFocus={fo} onBlur={bl}/>
                </F>
                <F label="What You Get (one bullet point per line)">
                  <textarea name="whatYouGet" value={form.whatYouGet} onChange={ch} rows={5} style={{ ...INP, resize:'vertical', lineHeight:1.65 }} placeholder={"Access to the IdeaHelm community\nStructured guidance and roadmaps\nPeer reviews and feedback"} onFocus={fo} onBlur={bl}/>
                </F>
              </>}

              {/* TAB 3 — ENROLL */}
              {tab === 'enroll' && <>
                <div style={{ background:'rgba(0,200,255,0.05)', border:'1px solid rgba(0,200,255,0.15)', borderRadius:12, padding:20, marginBottom:4 }}>
                  <p style={{ fontSize:14, color:'var(--cyan)', fontWeight:600, marginBottom:8 }}>📋 Google Form URL</p>
                  <p style={{ fontSize:13, color:'var(--muted)', lineHeight:1.7 }}>
                    When a user clicks "Enroll Now" on the program detail page, they will be taken to this Google Form. Paste your Google Form link below.
                  </p>
                </div>
                <F label="Google Form URL *">
                  <input name="googleFormUrl" required type="url" value={form.googleFormUrl} onChange={ch} style={INP} placeholder="https://forms.google.com/your-form-link" onFocus={fo} onBlur={bl}/>
                </F>
                <div style={{ background:'rgba(255,255,255,0.03)', border:'1px solid var(--border)', borderRadius:12, padding:20 }}>
                  <p style={{ fontSize:13, color:'var(--muted)', lineHeight:1.7 }}>
                    <strong style={{ color:'#fff' }}>How to get a Google Form link:</strong><br/>
                    1. Go to <span style={{ color:'var(--cyan)' }}>forms.google.com</span><br/>
                    2. Create your enrollment form<br/>
                    3. Click "Send" → Link icon → Copy the link<br/>
                    4. Paste it above
                  </p>
                </div>
              </>}

              {/* Actions */}
              <div style={{ display:'flex', gap:10, justifyContent:'space-between', alignItems:'center', borderTop:'1px solid var(--border)', paddingTop:20, marginTop:4 }}>
                <div style={{ display:'flex', gap:8 }}>
                  {tab !== 'basic' && <button type="button" onClick={() => setTab(tab==='enroll'?'content':'basic')} style={{ background:'transparent', border:'1px solid var(--border)', borderRadius:8, padding:'10px 18px', fontSize:13, fontWeight:600, color:'var(--muted)', cursor:'pointer' }}>← Back</button>}
                </div>
                <div style={{ display:'flex', gap:10 }}>
                  <button type="button" onClick={closeModal} style={{ background:'transparent', border:'1px solid var(--border)', borderRadius:8, padding:'10px 20px', fontSize:13, fontWeight:600, color:'var(--muted)', cursor:'pointer' }}>Cancel</button>
                  {tab !== 'enroll'
                    ? <button type="button" onClick={() => setTab(tab==='basic'?'content':'enroll')} style={{ background:'linear-gradient(90deg,#00c8ff,#9945f5)', border:'none', borderRadius:8, padding:'10px 22px', fontSize:13, fontWeight:700, color:'#fff', WebkitTextFillColor:'#fff', cursor:'pointer' }}>Next →</button>
                    : <button type="submit" style={{ background:'linear-gradient(90deg,#00c8ff,#9945f5)', border:'none', borderRadius:8, padding:'10px 26px', fontSize:14, fontWeight:700, color:'#fff', WebkitTextFillColor:'#fff', cursor:'pointer' }}>{editId ? 'Save Changes' : 'Add Program'}</button>
                  }
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─── DELETE CONFIRM ─── */}
      {delId && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.88)', zIndex:999, display:'flex', alignItems:'center', justifyContent:'center', padding:24, backdropFilter:'blur(8px)' }}>
          <div style={{ background:'#0d1225', border:'1px solid rgba(239,68,68,0.25)', borderRadius:20, padding:'40px clamp(24px,5vw,48px)', width:'100%', maxWidth:400, textAlign:'center' }}>
            <div style={{ fontSize:52, marginBottom:16 }}>⚠️</div>
            <h3 style={{ fontWeight:900, fontSize:22, color:'#fff', marginBottom:10 }}>Delete Program?</h3>
            <p style={{ color:'var(--muted)', fontSize:14, marginBottom:32, lineHeight:1.6 }}>
              This will permanently remove the program. This action cannot be undone.
            </p>
            <div style={{ display:'flex', gap:12, justifyContent:'center' }}>
              <button onClick={() => setDelId(null)} style={{ background:'transparent', border:'1px solid var(--border)', borderRadius:8, padding:'12px 24px', fontSize:14, fontWeight:600, color:'var(--muted)', cursor:'pointer' }}>Cancel</button>
              <button onClick={confirmDelete} style={{ background:'#dc2626', border:'none', borderRadius:8, padding:'12px 28px', fontSize:14, fontWeight:700, color:'#fff', cursor:'pointer' }}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function F({ label, children }) {
  return (
    <div>
      <label style={{ display:'block', fontSize:11, fontWeight:600, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'0.07em', marginBottom:8 }}>{label}</label>
      {children}
    </div>
  )
}
