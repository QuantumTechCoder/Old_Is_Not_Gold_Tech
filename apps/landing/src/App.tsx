const TEASERS = [
  {
    tag: 'Password Leak',
    quote: '"THIS PASSWORD IS ALREADY USED BY THE USER WITH USERNAME \'albert\'"',
    meta: 'BloxForge · Sign-Up Chaos',
  },
  {
    tag: 'Miswired Validator',
    quote: '"Enter your age: 25" → "Sorry, email already taken by another user!"',
    meta: 'PinBoardr · Onboarding Fail',
  },
  {
    tag: 'Identity Roulette',
    quote: '"Password is correct! Welcome, Albert!" (You logged in as john_doe)',
    meta: 'FaceVault · Auth Chaos',
  },
  {
    tag: 'Sisyphean Rules',
    quote: '"Needs 8+ chars" → "Must be under 16 chars" → "Locked out for 1 month."',
    meta: 'Vaultly · 20-Try Lockout',
  },
];

export default function App() {
  return (
    <>
      <div className="grid-bg" />
      <div className="page-shell">
        <header className="topbar">
          <a className="brand" href="/">
            <span className="brand-dot" />
            <span>OldIsNotGold.tech</span>
          </a>
          <nav className="nav-pills">
            <span className="pill">8 Playable Fails</span>
            <a
              className="pill"
              href="https://github.com/QuantumTechCoder/Old_Is_Not_Gold_Tech"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </nav>
        </header>

        <main className="hero">
          <div className="eyebrow">Pre-AI Era Tech Museum · Est. 1999–2022</div>
          <h1 className="hero-title">
            Before AI hallucinated, software broke in ways that felt personal.
          </h1>
          <p className="hero-sub">
            Step into an interactive museum of legendary pre-AI tech fails. Test
            broken sign-up flows, leak someone else’s password by accident, and
            survive impossible forms—zero real companies named.
          </p>
          <div className="cta-row">
            <a className="cta-primary" href="/gallery/">
              Enter the chaos <span>→</span>
            </a>
            <a className="cta-secondary" href="#hall-of-blunders">
              Preview the blunders
            </a>
          </div>

          <section id="hall-of-blunders" className="teasers">
            {TEASERS.map((item) => (
              <article key={item.tag} className="teaser-card">
                <span className="teaser-tag">{item.tag}</span>
                <p className="teaser-quote">{item.quote}</p>
                <div className="teaser-meta">{item.meta}</div>
              </article>
            ))}
          </section>
        </main>

        <footer className="footer">
          <span>oldisnotgold-tech.pages.dev · Built with React, Next.js &amp; Vue</span>
          <span>Parody archive — zero real brands disrespected.</span>
        </footer>
      </div>
    </>
  );
}
