const G = { background:'linear-gradient(90deg,#00c8ff,#7b5cf6)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }

const sections = [
  {
    title: 'Information We Collect',
    body: 'We collect information you voluntarily provide when you fill out enrollment forms, contact us, or interact with our platform. This includes your name, email address, phone number, and any other details you choose to share. We also collect basic usage data such as pages visited and time spent on the site to help us improve your experience.'
  },
  {
    title: 'How We Use Your Information',
    body: 'We use the information we collect solely to communicate with you about our programs, respond to your enquiries, and improve our platform. We do not use your data for automated decision-making or profiling. We will never sell your personal information to third parties.'
  },
  {
    title: 'Information Sharing',
    body: 'We do not sell, trade, or transfer your personal information to any third parties. We may share information only when required by law or to protect the rights and safety of our community members.'
  },
  {
    title: 'Data Security',
    body: 'We take reasonable measures to protect your personal information. However, no method of transmission over the internet is 100% secure. We encourage you to be mindful of the information you share online.'
  },
  {
    title: 'Cookies',
    body: 'Our website uses minimal cookies to ensure basic functionality. We do not use tracking or advertising cookies. You can disable cookies in your browser settings without affecting your use of the site.'
  },
  {
    title: 'Your Rights',
    body: 'You have the right to request access to, correction of, or deletion of any personal data we hold about you. To make such a request, please contact us at hello@ideahelm.com and we will respond within 7 business days.'
  },
  {
    title: 'Changes to This Policy',
    body: 'We may update this Privacy Policy from time to time. We will notify users of significant changes by posting a notice on our website. Continued use of our platform after any changes constitutes acceptance of the updated policy.'
  },
  {
    title: 'Contact',
    body: 'If you have any questions about this Privacy Policy, please reach out to us at hello@ideahelm.com. We are happy to help clarify anything.'
  },
]

export default function Privacy() {
  return (
    <main style={{ background:'var(--bg)', minHeight:'100vh', paddingTop:60 }}>
      <section style={{ maxWidth:780, margin:'0 auto', padding:'clamp(60px,8vw,100px) clamp(24px,5vw,48px) 100px' }}>
        <p style={{ fontSize:11, fontWeight:600, letterSpacing:'0.15em', textTransform:'uppercase', color:'var(--cyan)', marginBottom:16 }}>Legal</p>
        <h1 style={{ fontWeight:900, fontSize:'clamp(36px,5vw,60px)', letterSpacing:'-2px', lineHeight:1.0, marginBottom:12 }}>
          <span style={{ color:'#fff' }}>Privacy </span><span style={G}>Policy</span>
        </h1>
        <p style={{ fontSize:13, color:'var(--muted)', marginBottom:56 }}>Last updated: January 2026</p>

        <p style={{ fontSize:'clamp(14px,1.5vw,16px)', color:'var(--muted)', lineHeight:1.85, marginBottom:48 }}>
          At IdeaHelm, your privacy matters to us. This policy explains what information we collect, how we use it, and the choices you have. We keep things simple and transparent.
        </p>

        {sections.map((s, i) => (
          <div key={i} style={{ marginBottom:40, paddingBottom:40, borderBottom: i < sections.length-1 ? '1px solid var(--border)' : 'none' }}>
            <h2 style={{ fontSize:'clamp(17px,2vw,20px)', fontWeight:800, color:'var(--cyan)', marginBottom:14 }}>{s.title}</h2>
            <p style={{ fontSize:'clamp(14px,1.4vw,15px)', color:'var(--muted)', lineHeight:1.85 }}>{s.body}</p>
          </div>
        ))}
      </section>
    </main>
  )
}
