import SiteHeader from '../layout/SiteHeader.jsx'

export default function SceneScreen({ screen, subjects, visitedSubjects, allDiscovered, onNavigate }) {
  return <div className="screen active field-guide info-center">
    <SiteHeader title={screen.headerTitle} backTarget="home" onNavigate={onNavigate} />
    <main className="info-center-inner">
      <section className="info-center-panel" aria-labelledby="info-center-title">
        <h1 id="info-center-title">{screen.heading}</h1>
        <p className="info-center-intro">{allDiscovered ? screen.completionText : screen.introText}</p>
        <ul className="info-center-grid">
          {subjects.map((plant, i) => {
            const done = visitedSubjects.has(plant.id)
            return <li key={plant.id} className={`info-plant-card${done ? ' complete' : ''}`}>
              <button className="info-plant-link" onClick={() => onNavigate(plant.id)} aria-label={`${screen.discoverLabel} ${plant.name}${done ? ' (discovered)' : ''}`}>
                <span className="info-plant-number">Plant {String(i + 1).padStart(2, '0')}</span>
                <img src={plant.sceneImage.src} alt="" />
                <span className="info-plant-name">{plant.name}</span>
                <span className="info-plant-latin">{plant.subtitle}</span>
                <span className="info-plant-button" aria-hidden="true">{done ? '✓ Discovered' : screen.discoverLabel}</span>
              </button>
            </li>
          })}
        </ul>
        <div className="guide-progress info-center-progress" aria-live="polite">
          <p>{visitedSubjects.size} of {subjects.length} plants discovered</p>
          {allDiscovered && <button className="bog-entry-arrow" onClick={() => onNavigate('challenge')} aria-label="Enter THE BOG">
            <svg viewBox="0 0 200 100" aria-hidden="true"><path d="M8 30h108V8l76 42-76 42V70H8z" /></svg>
            <span>Enter THE BOG</span>
          </button>}
        </div>
      </section>
    </main>
  </div>
}
