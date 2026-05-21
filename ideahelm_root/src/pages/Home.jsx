import { useNavigate } from 'react-router-dom'

const G = { background:'linear-gradient(90deg,#00c8ff,#7b5cf6)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }

// Reusable btn styles
const btnGrad = { display:'inline-flex', alignItems:'center', gap:8, background:'linear-gradient(90deg,#00c8ff,#9945f5)', border:'none', borderRadius:10, padding:'15px 32px', fontSize:17, fontWeight:700, color:'#fff', WebkitTextFillColor:'#fff', cursor:'pointer', textDecoration:'none', letterSpacing:'-0.2px' }

export default function Home() {
  const navigate = useNavigate()
  const JOIN_FORM = 'https://forms.google.com' // ← Replace with your Google Form URL

  return (
    <main>

      {/* ═══════════════════════════════════════
          SECTION 1 — HERO
      ═══════════════════════════════════════ */}
      <section style={{ position:'relative', minHeight:'100vh', background:'var(--bg)', overflow:'hidden', display:'flex', flexDirection:'column' }}>

        {/* Background atmospheric effects */}
        <div style={{ position:'absolute', top:-80, right:-60, width:'54vw', height:'90vh', background:'radial-gradient(ellipse 48% 55% at 72% 22%, rgba(0,185,205,0.20) 0%, rgba(0,120,155,0.07) 45%, transparent 68%)', pointerEvents:'none' }} />
        <div style={{ position:'absolute', top:'45%', right:'8%', width:'28vw', height:'28vw', background:'radial-gradient(ellipse at center, rgba(100,0,200,0.13) 0%, transparent 65%)', pointerEvents:'none' }} />
        {/* Light rays */}
        {[{r:195,h:560,rot:17},{r:275,h:500,rot:11},{r:360,h:430,rot:6},{r:445,h:360,rot:2}].map((ray,i) => (
          <div key={i} style={{ position:'absolute', top:0, right:ray.r, width:1, height:ray.h, background:'linear-gradient(to bottom, rgba(0,210,228,0.10), transparent)', transform:`rotate(${ray.rot}deg)`, transformOrigin:'top right', opacity:1-i*0.15, pointerEvents:'none' }} />
        ))}

        {/* Content */}
        <div style={{ position:'relative', zIndex:5, paddingTop:'clamp(100px,12vh,140px)', paddingLeft:'clamp(24px,11vw,170px)', paddingRight:'clamp(24px,8vw,80px)', flex:1, display:'flex', flexDirection:'column', justifyContent:'center' }}>

          {/* Badge pill */}
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.15)', borderRadius:100, padding:'7px 18px 7px 11px', marginBottom:28, width:'fit-content' }}>
            <span style={{ width:6, height:6, borderRadius:'50%', background:'var(--cyan)', display:'inline-block', flexShrink:0 }} />
            <span style={{ fontFamily:'Courier New,monospace', fontSize:11, letterSpacing:'0.13em', color:'rgba(200,220,240,0.85)', textTransform:'uppercase' }}>Navigate Your Ideas</span>
          </div>

          {/* Headline */}
          <div style={{ fontWeight:900, fontSize:'clamp(52px,7.5vw,96px)', lineHeight:1.0, letterSpacing:'-4px', marginBottom:28 }}>
            <span style={{ display:'block', color:'#fff', whiteSpace:'nowrap' }}>Turn Ideas</span>
            <span style={{ display:'block', whiteSpace:'nowrap' }}>
              <span style={{ color:'#fff' }}>Into </span>
              <span style={G}>Impact.</span>
            </span>
          </div>

          {/* Subtext */}
          <p style={{ fontSize:'clamp(16px,1.5vw,18px)', color:'rgba(148,165,198,0.9)', lineHeight:1.65, maxWidth:520, marginBottom:14 }}>
            Navigate from concept to execution with clarity and confidence. IdeaHelm provides the strategic frameworks to transform your vision into measurable outcomes.
          </p>

          {/* Quote */}
          <p style={{ fontFamily:'Courier New,monospace', fontSize:13, fontStyle:'italic', color:'rgba(0,195,218,0.46)', marginBottom:44 }}>
            "The best time to start was yesterday. The second best time is now."
          </p>

          {/* CTA Button */}
          <div>
            <a href={JOIN_FORM} target="_blank" rel="noopener noreferrer" style={btnGrad}>
              Join Community &nbsp;→
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{ position:'absolute', bottom:32, left:'52%', transform:'translateX(-50%)', display:'flex', flexDirection:'column', alignItems:'center', gap:7, zIndex:5 }}>
          <span style={{ fontSize:10, letterSpacing:'0.22em', color:'rgba(255,255,255,0.20)', textTransform:'uppercase' }}>Scroll</span>
          <div style={{ width:1, height:38, background:'linear-gradient(to bottom, rgba(255,255,255,0.26), transparent)' }} />
        </div>
      </section>


      {/* ═══════════════════════════════════════
          SECTION 2 — WHY COMMUNITY
      ═══════════════════════════════════════ */}
      <section style={{ padding:'clamp(60px,8vw,110px) clamp(24px,8vw,80px)', background:'var(--bg)' }}>
        <p style={{ fontSize:11, fontWeight:600, letterSpacing:'0.15em', textTransform:'uppercase', color:'var(--cyan)', marginBottom:16 }}>Community First</p>
        <h2 style={{ fontWeight:900, fontSize:'clamp(32px,5vw,60px)', letterSpacing:'-2px', lineHeight:1.05, marginBottom:20 }}>
          <span style={{ color:'#fff' }}>Why Community Changes<br/></span>
          <span style={G}>Everything</span>
        </h2>
        <p style={{ fontSize:'clamp(15px,1.5vw,17px)', color:'var(--muted)', lineHeight:1.75, maxWidth:640, marginBottom:56 }}>
          The most successful people didn't get there alone. They had mentors, peers, and an environment that demanded the best from them. IdeaHelm is that environment.
        </p>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(300px,1fr))', gap:16 }}>
          {[
            { icon:'👥', title:'The Power of Community',    desc:'Surround yourself with driven individuals who push each other further than any solo effort could. Real connections, real accountability, real results.' },
            { icon:'⏰', title:'Start Early, Win Big',      desc:'The biggest advantage you can have is time. Those who start building skills, networks, and ventures early compound their success exponentially.' },
            { icon:'⚡', title:'Momentum Over Perfection',  desc:"Ideas die in isolation. Our community keeps momentum alive — with peer reviews, feedback loops, and people who've walked the path before you." },
            { icon:'📈', title:'Shared Growth Multiplies',  desc:"When one member lands a job or launches a startup, the entire community learns. Collective intelligence is IdeaHelm's unfair advantage." },
          ].map(c => (
            <div key={c.title} style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:16, padding:'28px 24px', display:'flex', gap:18, alignItems:'flex-start' }}>
              <div style={{ width:44, height:44, borderRadius:12, background:'rgba(0,150,210,0.12)', border:'1px solid rgba(0,200,255,0.18)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:20, flexShrink:0 }}>{c.icon}</div>
              <div>
                <h3 style={{ fontSize:17, fontWeight:700, color:'#fff', marginBottom:10 }}>{c.title}</h3>
                <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7 }}>{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* ═══════════════════════════════════════
          SECTION 3 — ABOUT (split layout)
      ═══════════════════════════════════════ */}
      <section style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', background:'var(--bg)' }}>
        {/* Left — maze visual */}
        <div style={{ position:'relative', minHeight:400, background:'linear-gradient(135deg,#0d1832,#182848,#0d1832)', overflow:'hidden' }}>
          <svg width="100%" height="100%" viewBox="0 0 400 420" preserveAspectRatio="xMidYMid slice" style={{ position:'absolute', inset:0 }}>
            <defs>
              <linearGradient id="mg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1a2d5a"/>
                <stop offset="100%" stopColor="#243870"/>
              </linearGradient>
            </defs>
            <rect width="400" height="420" fill="url(#mg)"/>
            <g stroke="#3a5898" strokeWidth="0.7" opacity="0.55">
              {Array.from({length:11},(_,i)=><line key={'h'+i} x1="0" y1={i*42} x2="400" y2={i*42}/>)}
              {Array.from({length:11},(_,i)=><line key={'v'+i} x1={i*40} y1="0" x2={i*40} y2="420"/>)}
            </g>
            <g fill="#1e3060" stroke="#4a68b0" strokeWidth="0.7" opacity="0.8">
              {[[40,40,40,42],[130,0,40,82],[210,42,80,42],[0,125,80,42],[165,125,40,82],[295,82,42,84],[80,210,84,42],[255,210,82,42],[40,295,42,84],[164,295,80,42],[340,252,60,84],[340,40,42,42],[82,124,40,42],[205,160,40,80]].map(([x,y,w,h],i)=>(
                <rect key={i} x={x} y={y} width={w} height={h}/>
              ))}
            </g>
          </svg>
          {/* Corner accent */}
          <div style={{ position:'absolute', bottom:0, left:0, width:70, height:70, borderBottom:'2px solid var(--cyan)', borderLeft:'2px solid var(--cyan)', pointerEvents:'none' }} />
          {/* Top link */}
          <div style={{ position:'absolute', top:20, left:0, right:0, display:'flex', justifyContent:'center', zIndex:2 }}>
            <button onClick={()=>navigate('/about')} style={{ background:'none', border:'none', fontFamily:'Courier New,monospace', fontSize:13, color:'var(--cyan)', cursor:'pointer', letterSpacing:'0.05em' }}>
              Learn about our community →
            </button>
          </div>
        </div>

        {/* Right — text */}
        <div style={{ padding:'clamp(48px,6vw,80px) clamp(24px,5vw,60px)', background:'var(--bg)', display:'flex', flexDirection:'column', justifyContent:'center' }}>
          <p style={{ fontSize:11, fontWeight:600, letterSpacing:'0.15em', textTransform:'uppercase', color:'var(--cyan)', marginBottom:20 }}>01 — About</p>
          <h2 style={{ fontWeight:900, fontSize:'clamp(28px,3.5vw,50px)', letterSpacing:'-2px', lineHeight:1.08, marginBottom:24 }}>
            Every Great Idea<br/>Deserves <span style={G}>Direction</span>
          </h2>
          <p style={{ fontSize:'clamp(14px,1.4vw,16px)', color:'var(--muted)', lineHeight:1.8, marginBottom:40 }}>
            IdeaHelm provides the frameworks and insights to transform concepts into real-world outcomes. We believe that with the right strategic guidance, any idea can become a powerful force for change.
          </p>
          <div style={{ display:'flex', flexWrap:'wrap', gap:24 }}>
            {[['🧭','Navigate','Clear direction'],['🎯','Focus','Sharp precision'],['⚡','Execute','Defined paths']].map(([icon,title,sub])=>(
              <div key={title} style={{ display:'flex', alignItems:'center', gap:10 }}>
                <div style={{ width:36, height:36, borderRadius:10, background:'rgba(0,150,200,0.12)', border:'1px solid rgba(0,200,255,0.18)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:16 }}>{icon}</div>
                <div>
                  <div style={{ fontSize:13, fontWeight:700, color:'#fff' }}>{title}</div>
                  <div style={{ fontSize:11, color:'var(--muted)' }}>{sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ═══════════════════════════════════════
          SECTION 4 — SERVICES / FRAMEWORKS
      ═══════════════════════════════════════ */}
      <section style={{ padding:'clamp(60px,8vw,110px) clamp(24px,8vw,80px)', background:'var(--bg)' }}>
        <p style={{ fontSize:11, fontWeight:600, letterSpacing:'0.15em', textTransform:'uppercase', color:'var(--cyan)', marginBottom:16 }}>02 — Services</p>
        <h2 style={{ fontWeight:900, fontSize:'clamp(28px,4vw,56px)', letterSpacing:'-2px', lineHeight:1.05, marginBottom:56 }}>
          <span style={{ color:'#fff' }}>The Frameworks That<br/></span>
          <span style={G}>Drive Results</span>
        </h2>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:16 }}>
          {[
            { num:'01', icon:'🔍', title:'Idea Validation',    desc:'Rigorously test your concepts against market realities. We help you identify opportunities and eliminate blind spots before committing resources.' },
            { num:'02', icon:'🗺️', title:'Strategic Planning', desc:'Build comprehensive strategic frameworks tailored to your vision. From competitive analysis to go-to-market strategy, we map the terrain.' },
            { num:'03', icon:'🔀', title:'Execution Roadmaps', desc:'Transform strategy into actionable milestones. Our structured roadmaps keep your team aligned and momentum building toward measurable goals.' },
            { num:'04', icon:'📊', title:'Growth Insights',    desc:'Data-driven insights that reveal hidden growth vectors. We analyze patterns and provide the intelligence needed to scale with confidence.' },
          ].map(c => (
            <div key={c.title} style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:16, padding:'32px 28px', position:'relative' }}>
              <span style={{ position:'absolute', top:20, right:24, fontSize:12, color:'rgba(255,255,255,0.12)', fontWeight:700 }}>{c.num}</span>
              <div style={{ width:48, height:48, borderRadius:14, background:'rgba(0,150,210,0.12)', border:'1px solid rgba(0,200,255,0.18)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:22, marginBottom:24 }}>{c.icon}</div>
              <h3 style={{ fontSize:20, fontWeight:800, color:'#fff', marginBottom:12, letterSpacing:'-0.3px' }}>{c.title}</h3>
              <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.75 }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </section>


      {/* ═══════════════════════════════════════
          SECTION 5 — VISION
      ═══════════════════════════════════════ */}
      <section style={{ padding:'clamp(80px,10vw,130px) 24px', textAlign:'center', background:'var(--bg2)', position:'relative' }}>
        <div style={{ position:'absolute', left:0, right:0, top:'50%', height:1, background:'linear-gradient(90deg,transparent,rgba(0,200,255,0.18),rgba(123,92,246,0.18),transparent)', pointerEvents:'none' }} />
        <p style={{ fontSize:11, fontWeight:600, letterSpacing:'0.15em', textTransform:'uppercase', color:'var(--cyan)', marginBottom:20 }}>03 — Vision</p>
        <h2 style={{ fontWeight:900, fontSize:'clamp(36px,6vw,72px)', letterSpacing:'-3px', lineHeight:1.0, marginBottom:32 }}>
          <span style={{ color:'#fff' }}>Your Ideas Deserve<br/></span>
          <span style={G}>Execution.</span>
        </h2>
        <p style={{ fontSize:'clamp(15px,1.5vw,18px)', color:'var(--muted)', lineHeight:1.75, maxWidth:600, margin:'0 auto 48px' }}>
          Ideas are powerful, but action creates impact. The distance between a concept and a breakthrough is measured in strategic steps. Take the first one today.
        </p>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'center' }}>
          <div style={{ width:110, height:1, background:'rgba(0,200,255,0.35)' }} />
          <div style={{ width:8, height:8, borderRadius:'50%', background:'var(--cyan)', margin:'0 3px' }} />
          <div style={{ width:150, height:1, background:'rgba(255,255,255,0.07)' }} />
          <div style={{ width:8, height:8, borderRadius:'50%', background:'var(--purple)', margin:'0 3px' }} />
          <div style={{ width:90, height:1, background:'rgba(255,255,255,0.04)' }} />
        </div>
      </section>


      {/* ═══════════════════════════════════════
          SECTION 6 — CTA / TAKE ACTION
      ═══════════════════════════════════════ */}
      <section style={{ padding:'clamp(80px,10vw,130px) 24px', textAlign:'center', background:'var(--bg2)' }}>
        <p style={{ fontSize:11, fontWeight:600, letterSpacing:'0.15em', textTransform:'uppercase', color:'var(--cyan)', marginBottom:20 }}>04 — Take Action</p>
        <h2 style={{ fontWeight:900, fontSize:'clamp(36px,6vw,72px)', letterSpacing:'-3px', lineHeight:1.0, marginBottom:24 }}>
          <span style={{ color:'#fff' }}>Start Building Your<br/></span>
          <span style={G}>Vision Today</span>
        </h2>
        <p style={{ fontSize:'clamp(15px,1.5vw,18px)', color:'var(--muted)', lineHeight:1.75, maxWidth:540, margin:'0 auto 16px' }}>
          Join IdeaHelm and gain access to the strategic tools and frameworks that turn ambitious ideas into reality.
        </p>
        <p style={{ fontFamily:'Courier New,monospace', fontSize:13, fontStyle:'italic', color:'rgba(0,195,218,0.46)', marginBottom:44 }}>
          "Ideas die in isolation. Let's build something together."
        </p>
        <a href={JOIN_FORM} target="_blank" rel="noopener noreferrer" style={btnGrad}>
          Join Community &nbsp;→
        </a>
      </section>

    </main>
  )
}
