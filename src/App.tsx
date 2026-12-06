import Admin from './Admin'
import './App.css'
function App() {
  if (window.location.pathname === '/admin') {
    return <Admin />
  }

  return (
    <div className="app-container">
      <header className="header">
        <div className="header-content">
          <img src="/assets/logo-ang.png" alt="Logo Agence nationale des greffes" className="logo" />
          <h1 className="agency-name">Agence nationale des greffes</h1>
        </div>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-content">
            <h2 className="hero-title">Journée scientifique de l'ANG</h2>
            <p className="hero-date">17 Décembre 2026</p>
            <h3 className="hero-theme">L'importance de la vaccination après une greffe rénale</h3>
          </div>
        </section>

        <section className="objectives-section">
          <div className="section-content">
            <h2 className="section-title">Objectifs de la journée</h2>
            <ul className="objectives-list">
              <li>Sensibiliser à l'importance cruciale de la vaccination chez les patients transplantés rénaux.</li>
              <li>Présenter les dernières recommandations et avancées scientifiques en matière de vaccination post-greffe.</li>
              <li>Échanger sur les stratégies d'optimisation des couvertures vaccinales et de gestion des risques.</li>
              <li>Renforcer la collaboration entre professionnels de santé pour une meilleure prise en charge.</li>
            </ul>
          </div>
        </section>

        <section className="program-section">
          <div className="section-content">
            <h2 className="section-title">Programme chronologique</h2>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-time">09:00 - 09:30</div>
                <div className="timeline-event">
                  <h4 className="event-title">Ouverture de la journée et mot de bienvenue</h4>
                  <p className="event-speaker">Pr. Jean Dupont (Directeur de l'ANG)</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-time">09:30 - 10:30</div>
                <div className="timeline-event">
                  <h4 className="event-title">Conférence plénière : Enjeux de la vaccination chez le transplanté rénal</h4>
                  <p className="event-speaker">Dr. Sophie Martin (Néphrologue, CHU Paris)</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-time">10:30 - 11:00</div>
                <div className="timeline-event">
                  <h4 className="event-title">Pause-café et échanges</h4>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-time">11:00 - 12:00</div>
                <div className="timeline-event">
                  <h4 className="event-title">Table ronde : Stratégies vaccinales adaptées et cas cliniques</h4>
                  <p className="event-speaker">Pr. Marc Dubois (Immunologue), Dr. Anne Leroy (Infectiologue)</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-time">12:00 - 12:30</div>
                <div className="timeline-event">
                  <h4 className="event-title">Session de questions-réponses et clôture</h4>
                  <p className="event-speaker">Modérateurs : Pr. Dupont, Dr. Martin</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
