export default function WelcomeScreen({ screen, onNavigate }) {
  return <div className="screen active welcome-screen">
    <main className="welcome-inner">
      <div className="welcome-fly"><img src={screen.mascotImage.src} alt={screen.mascotImage.alt} /></div>
      <section className="welcome-panel" aria-labelledby="welcome-title">
        <h1 id="welcome-title">{screen.lines[0]}</h1>
        {screen.lines.slice(1).map(line => <p key={line}>{line}</p>)}
        <div className="welcome-action">
          <button className="welcome-go" onClick={() => onNavigate(screen.button.target)}>{screen.button.label}</button>
          <svg className="welcome-cursor" viewBox="0 0 64 64" aria-hidden="true">
            <g stroke="#1a1a1a" strokeWidth="3" strokeLinecap="round"><path d="M20 4v8M6 12l6 5M4 26h8M30 8l-4 6" /></g>
            <path d="M18 18l34 14-14 4 12 14-6 5-12-14-6 13z" fill="#fff" stroke="#1a1a1a" strokeWidth="3" strokeLinejoin="round" />
          </svg>
        </div>
      </section>
    </main>
  </div>
}
