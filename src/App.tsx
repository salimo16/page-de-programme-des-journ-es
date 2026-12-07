import { useState } from 'react'
import Admin from './Admin'
import { programmeInitial, type Programme } from './programme'
import './App.css'

function App() {
  const [programme] = useState<Programme>(() => {
    const sauvegarde = localStorage.getItem('programmeANG')

    if (sauvegarde) {
      try {
        return { ...programmeInitial, ...JSON.parse(sauvegarde) }
      } catch {
        return programmeInitial
      }
    }

    return programmeInitial
  })
  const [adminConnecte, setAdminConnecte] = useState(
    () => sessionStorage.getItem('angAdminConnecte') === 'true'
  )
  const [identifiant, setIdentifiant] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [erreurConnexion, setErreurConnexion] = useState('')
  if (window.location.pathname === '/admin') {
    if (adminConnecte) {
      return <Admin />
    }

    return (
      <div className="admin-login">
        <h2>Administration ANG</h2>
        <form onSubmit={(e) => {
          e.preventDefault()
          if (identifiant === 'admin' && motDePasse === 'ANG2026') {
            sessionStorage.setItem('angAdminConnecte', 'true')
            setAdminConnecte(true)
            setErreurConnexion('')
          } else {
            setErreurConnexion('Identifiant ou mot de passe incorrect.')
          }
        }}>
          <input
            type="text"
            placeholder="Identifiant"
            value={identifiant}
            onChange={(e) => setIdentifiant(e.target.value)}
          />
          <input
            type="password"
            placeholder="Mot de passe"
            value={motDePasse}
            onChange={(e) => setMotDePasse(e.target.value)}
          />
          <button type="submit">Se connecter</button>
          {erreurConnexion && <p>{erreurConnexion}</p>}
        </form>
      </div>
    )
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
        <section
  className="hero-section"
style={programme.imageFond ? {
  backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.12), rgba(0, 0, 0, 0.12)), url(${programme.imageFond})`,
  backgroundSize: 'contain',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  backgroundColor: '#2A6273',
  minHeight: '480px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
} : undefined}
>
  <div className="hero-content">
    <h2 className="hero-title">{programme.titreJournee}</h2>
    <p className="hero-date">{programme.date}</p>
    <h3 className="hero-theme">{programme.theme}</h3>
  </div>
</section>

        {programme.motDirecteurGeneral && (programme.motDirecteurGeneral.texte || programme.motDirecteurGeneral.photo) && (
          <section className='message-section'>
            <div className='section-content'>
              <h2 className='section-title'>Le mot du Directeur général de l'ANG</h2>
              <div className='message-card'>
                {programme.motDirecteurGeneral.photo && <img src={programme.motDirecteurGeneral.photo} alt='Directeur général de l’ANG' className='message-photo' />}
                {programme.motDirecteurGeneral.texte && <p className='message-text'>{programme.motDirecteurGeneral.texte}</p>}
              </div>
            </div>
          </section>
        )}
        {programme.motChefDepartementMedical && (programme.motChefDepartementMedical.texte || programme.motChefDepartementMedical.photo) && (
          <section className='message-section'>
            <div className='section-content'>
              <h2 className='section-title'>Le mot du Chef du département médical de l'ANG</h2>
              <div className='message-card'>
                {programme.motChefDepartementMedical.photo && <img src={programme.motChefDepartementMedical.photo} alt='Chef du département médical de l’ANG' className='message-photo' />}
                {programme.motChefDepartementMedical.texte && <p className='message-text'>{programme.motChefDepartementMedical.texte}</p>}
              </div>
            </div>
          </section>
        )}
        <section className="objectives-section">
          <div className="section-content">
            <h2 className="section-title">Objectifs de la journée</h2>
            <ul className="objectives-list">
              {programme.objectifs.map((objectif, index) => (
                <li key={index}>{objectif}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="program-section">
          <div className="section-content">
            <h2 className="section-title">Programme chronologique</h2>
            <div className="timeline">
              {programme.interventions.map((intervention) => (
                <div className="timeline-item" key={intervention.id}>
                  <div className="timeline-time">{intervention.horaire}</div>
                  <div className="timeline-event">
                    <h4 className="event-title">{intervention.titre}</h4>
                    {intervention.intervenants.map((intervenant) => (
                      <p className="event-speaker" key={intervenant.id}>
                        {intervenant.nom}
                        {intervenant.fonction ? ` (${intervenant.fonction})` : ''}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        {(programme.coordinateursAtelier ?? []).length > 0 && (
          <section className="program-section">
            <div className="section-content">
              <h2 className="section-title">Coordinateurs des ateliers</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px', marginTop: '25px' }}>
                {programme.coordinateursAtelier.map((coordinateur) => (
                  <div key={coordinateur.id} style={{ background: '#fff', borderRadius: '12px', padding: '22px', textAlign: 'center', boxShadow: '0 3px 12px rgba(0,0,0,0.08)' }}>
                    {coordinateur.photo && <img src={coordinateur.photo} alt={coordinateur.prenom + ' ' + coordinateur.nom} style={{ width: '125px', height: '125px', objectFit: 'cover', borderRadius: '50%', margin: '0 auto 15px' }} />}
                    <h3 style={{ color: '#2A6273', marginBottom: '8px' }}>{coordinateur.prenom} {coordinateur.nom}</h3>
                    <p style={{ color: '#555' }}>{coordinateur.atelier}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

            </main>

      <footer style={{ textAlign: 'center', padding: '12px', fontSize: '11px' }}>
        <a
          href="/admin"
          style={{ color: '#b0b0b0', textDecoration: 'none' }}
        >
          Administration
        </a>
      </footer>
    </div>
  )
}

export default App
