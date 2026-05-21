const G = { background:'linear-gradient(90deg,#00c8ff,#7b5cf6)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }

const sections = [
  {
    title: 'Acceptance of Terms',
    body: 'By accessing or using IdeaHelm, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please do not use our platform. We reserve the right to update these terms at any time, and continued use of the platform constitutes acceptance of the updated terms.'
  },
  {
    title: 'Use of the Platform',
    body: 'IdeaHelm is an online community platform designed to help startup enthusiasts and software job aspirants connect and collaborate. You agree to use the platform only for lawful purposes and in a manner that does not infringe the rights of others or restrict their use of the platform.'
  },
  {
    title: 'Community Standards',
    body: 'All members of the IdeaHelm community are expected to treat each other with respect and professionalism. We do not tolerate harassment, discrimination, spam, or any form of harmful behaviour. Violations may result in removal from the community without notice.'
  },
  {
    title: 'Program Enrollment',
    body: 'Enrollment in IdeaHelm programs is subject to availability. By enrolling, you agree to engage with the program in good faith and respect the community guidelines. IdeaHelm reserves the right to refuse or revoke enrollment at its discretion.'
  },
  {
    title: 'No Guarantees',
    body: 'IdeaHelm is an early-stage platform that provides guidance and community access. We do not guarantee specific outcomes, job placement, funding, or business success. Our programs are designed to support your journey, but results depend entirely on your own effort and circumstances.'
  },
  {
    title: 'Intellectual Property',
    body: 'All content on the IdeaHelm platform — including text, graphics, logos, and program materials — is the property of IdeaHelm and protected by applicable intellectual property laws. You may not reproduce or distribute our content without prior written consent.'
  },
  {
    title: 'Limitation of Liability',
    body: 'IdeaHelm shall not be liable for any indirect, incidental, or consequential damages arising from your use of our platform or programs. We provide our services on an "as is" basis without warranties of any kind, express or implied.'
  },
  {
    title: 'Governing Law',
    body: 'These terms are governed by the laws of India. Any disputes arising from these terms or your use of the platform shall be subject to the exclusive jurisdiction of the courts of India.'
  },
  {
    title: 'Contact',
    body: 'If you have any questions about these Terms and Conditions, please contact us at hello@ideahelm.com.'
  },
]

export default function Terms() {
  return (
    <main style={{ background:'var(--bg)', minHeight:'100vh', paddingTop:60 }}>
      <section style={{ maxWidth:780, margin:'0 auto', padding:'clamp(60px,8vw,100px) clamp(24px,5vw,48px) 100px' }}>
        <p style={{ fontSize:11, fontWeight:600, letterSpacing:'0.15em', textTransform:'uppercase', color:'var(--cyan)', marginBottom:16 }}>Legal</p>
        <h1 style={{ fontWeight:900, fontSize:'clamp(36px,5vw,60px)', letterSpacing:'-2px', lineHeight:1.0, marginBottom:12 }}>
          <span style={{ color:'#fff' }}>Terms & </span><span style={G}>Conditions</span>
        </h1>
        <p style={{ fontSize:13, color:'var(--muted)', marginBottom:56 }}>Last updated: January 2026</p>

        <p style={{ fontSize:'clamp(14px,1.5vw,16px)', color:'var(--muted)', lineHeight:1.85, marginBottom:48 }}>
          Please read these Terms and Conditions carefully before using IdeaHelm. By accessing our platform, you agree to be bound by these terms.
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
