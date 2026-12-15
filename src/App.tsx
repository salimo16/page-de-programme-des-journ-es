import { useState, useEffect } from 'react'
import Admin from './Admin'
import { programmeInitial, type Programme } from './programme'
import './App.css'
import { supabase } from './lib/supabase'
import { chargerProgramme } from './lib/programmeService'

function App() {
  const [programme, setProgramme] = useState<Programme>(programmeInitial)

  useEffect(() => {
    chargerProgramme()
      .then(setProgramme)
      .catch((error) => {
        console.error('Erreur chargement Supabase :', error)
      })
  }, [])

  const [adminConnecte, setAdminConnecte] = useState(
    () => sessionStorage.getItem('angAdminConnecte') === 'true'
  )
  const [identifiant, setIdentifiant] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [erreurConnexion, setErreurConnexion] = useState('')
  const [inscriptionValidee, setInscriptionValidee] = useState(false)
  const [choixInscription, setChoixInscription] = useState(false)
  const [confirmationDejaInscrit, setConfirmationDejaInscrit] = useState(false)
  const [civilite, setCivilite] = useState<'Monsieur' | 'Madame'>('Monsieur')
  const [nom, setNom] = useState('')
  const [prenom, setPrenom] = useState('')
  const [telephone, setTelephone] = useState('')
  const [etablissement, setEtablissement] = useState('')
  const [grade, setGrade] = useState('')
  const [specialite, setSpecialite] = useState('')
  const [email, setEmail] = useState('')
  const [messageInscription, setMessageInscription] = useState('')
  const [inscriptionEnCours, setInscriptionEnCours] = useState(false)

  const inscrireParticipant = async (e: React.FormEvent) => {
    e.preventDefault()
    setInscriptionEnCours(true)

    setMessageInscription(
      `L’Agence Nationale des Greffes vous souhaite la bienvenue, ${civilite} ${nom.trim().toUpperCase()}.`
    )

    try {
      const { error } = await supabase
        .from('attendees')
        .insert([{
          civilite: civilite,
          name: nom.trim(),
          first_name: prenom.trim(),
          phone: telephone.trim(),
          establishment: etablissement.trim(),
          grade: grade.trim(),
          specialty: specialite.trim(),
          email: email.trim() || null
        }])

      if (error) {
        if (error.code === '23505') {
          setMessageInscription('Ce numéro de téléphone est déjà inscrit.')
        } else {
          setMessageInscription("Erreur lors de l'inscription. Veuillez réessayer.")
          console.error(error)
        }
        return
      }

      setInscriptionValidee(true)
      setMessageInscription(
        `L’Agence Nationale des Greffes vous souhaite la bienvenue, ${civilite} ${nom.trim().toUpperCase()}.`
      )
    } finally {
      setInscriptionEnCours(false)
    }
  }

  if (window.location.pathname === '/admin') {
    if (adminConnecte) {
      return <Admin />
    }

    return (
      <div className="admin-login">
        <h2>Administration ANG</h2>
        <form onSubmit={async (e) => {
          e.preventDefault()

          const { data, error } = await supabase.auth.signInWithPassword({
            email: identifiant,
            password: motDePasse
          })

          if (error || data.user?.id !== 'a3d5daf4-9c1a-4b09-bcc6-cef233396b0c') {
            await supabase.auth.signOut()
            setErreurConnexion('Identifiants incorrects ou accès non autorisé.')
          } else {
            setAdminConnecte(true)
            setErreurConnexion('')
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

  if (!inscriptionValidee) {

    // Premier écran : choix entre déjà inscrit et nouvelle inscription
    if (!choixInscription && !confirmationDejaInscrit) {
      return (
        <div style={{
          minHeight: '100vh',
          background: '#F8F8F8',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '25px'
        }}>
          <div style={{
            background: '#FFFFFF',
            padding: '30px',
            borderRadius: '14px',
            width: '100%',
            maxWidth: '480px',
            textAlign: 'center',
            boxShadow: '0 3px 15px rgba(0,0,0,0.10)'
          }}>
            <img
              src="https://dblyzlslakttmguuhupa.supabase.co/storage/v1/object/public/ang-photos/logo-ang.png"
              alt="Logo ANG"
              style={{ width: '100px', marginBottom: '20px' }}
            />

            <h2 style={{ color: '#2A6273' }}>
              Bienvenue à la Journée scientifique de l'ANG
            </h2>

            <p style={{ margin: '25px 0', lineHeight: '1.6' }}>
              Avez-vous déjà effectué votre inscription à la Journée scientifique de l'ANG ?
            </p>

            <button
              onClick={() => setConfirmationDejaInscrit(true)}
              style={{
                width: '100%',
                padding: '14px',
                background: '#2A6273',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                marginBottom: '12px'
              }}
            >
              OUI, je suis déjà inscrit(e)
            </button>

            <button
              onClick={() => setChoixInscription(true)}
              style={{
                width: '100%',
                padding: '14px',
                background: '#00B6B6',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              NON, je souhaite m'inscrire
            </button>
          </div>
        </div>
      )
    }

    // Deuxième écran : confirmation pour les personnes déjà inscrites
    if (confirmationDejaInscrit) {
      return (
        <div style={{
          minHeight: '100vh',
          background: '#F8F8F8',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '25px'
        }}>
          <div style={{
            background: '#FFFFFF',
            padding: '30px',
            borderRadius: '14px',
            width: '100%',
            maxWidth: '480px',
            textAlign: 'center',
            boxShadow: '0 3px 15px rgba(0,0,0,0.10)'
          }}>
            <h2 style={{ color: '#2A6273' }}>
              Confirmation de votre inscription
            </h2>

            <p style={{ margin: '25px 0', lineHeight: '1.6' }}>
              En cliquant sur Confirmer, vous déclarez avoir déjà effectué votre inscription à la Journée scientifique de l'ANG.
            </p>

            <button
              onClick={() => {
                setMessageInscription('Bienvenue à la Journée scientifique de l’ANG.')
                setInscriptionValidee(true)
              }}
              style={{
                width: '100%',
                padding: '14px',
                background: '#00B6B6',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                marginBottom: '12px'
              }}
            >
              Confirmer et accéder au programme
            </button>

            <button
              onClick={() => setConfirmationDejaInscrit(false)}
              style={{
                width: '100%',
                padding: '14px',
                background: '#2A6273',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              Retour
            </button>
          </div>
        </div>
      )
    }

    // Troisième écran : formulaire d'inscription
    return (
      <div style={{
        minHeight: '100vh',
        background: '#F8F8F8',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '25px'
      }}>
        <form
          onSubmit={inscrireParticipant}
          style={{
            background: '#FFFFFF',
            padding: '30px',
            borderRadius: '14px',
            width: '100%',
            maxWidth: '480px',
            boxShadow: '0 3px 15px rgba(0,0,0,0.10)'
          }}
        >
          <img
            src="https://dblyzlslakttmguuhupa.supabase.co/storage/v1/object/public/ang-photos/logo-ang.png"
            alt="Logo ANG"
            style={{ width: '100px', display: 'block', margin: '0 auto 20px' }}
          />

          <h2 style={{ color: '#2A6273', textAlign: 'center' }}>
            Inscription à la Journée scientifique de l'ANG
          </h2>

          <div style={{ marginBottom: '18px' }}>
            <label style={{
              display: 'block',
              marginBottom: '10px',
              fontWeight: '600'
            }}>
              Civilité *
            </label>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                type="button"
                onClick={() => setCivilite('Monsieur')}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: civilite === 'Monsieur' ? '#2A6273' : '#EEEEEE',
                  color: civilite === 'Monsieur' ? '#FFFFFF' : '#333333',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              >
                Monsieur
              </button>

              <button
                type="button"
                onClick={() => setCivilite('Madame')}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: civilite === 'Madame' ? '#2A6273' : '#EEEEEE',
                  color: civilite === 'Madame' ? '#FFFFFF' : '#333333',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              >
                Madame
              </button>
            </div>
          </div>

          <input required placeholder="Nom *" value={nom} onChange={e => setNom(e.target.value)} />
          <input required placeholder="Prénom *" value={prenom} onChange={e => setPrenom(e.target.value)} />
          <input required type="tel" placeholder="Numéro de téléphone *" value={telephone} onChange={e => setTelephone(e.target.value)} />
          <input required placeholder="Établissement *" value={etablissement} onChange={e => setEtablissement(e.target.value)} />
          <input required placeholder="Grade *" value={grade} onChange={e => setGrade(e.target.value)} />
          <input required placeholder="Spécialité *" value={specialite} onChange={e => setSpecialite(e.target.value)} />
          <input type="email" placeholder="Adresse e-mail (facultative)" value={email} onChange={e => setEmail(e.target.value)} />

          {messageInscription && (
            <p style={{ color: '#c0392b' }}>{messageInscription}</p>
          )}

          <button
            type="submit"
            disabled={inscriptionEnCours}
            style={{
              width: '100%',
              padding: '14px',
              marginTop: '15px',
              background: '#2A6273',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            {inscriptionEnCours ? 'Inscription en cours...' : "Valider mon inscription"}
          </button>
        </form>
      </div>
    )
  }

  // Affichage du programme après validation ou confirmation
  return (
    <div className="app-container">
      <header className="header">
        <div className="header-content">
          <img
            src="https://dblyzlslakttmguuhupa.supabase.co/storage/v1/object/public/ang-photos/logo-ang.png"
            alt="Logo Agence nationale des greffes"
            className="logo"
          />
          <h1 className="agency-name">Agence nationale des greffes</h1>
        </div>
      </header>

      {inscriptionValidee && (
        <div style={{
          background: '#E8F5E9',
          color: '#256B35',
          padding: '18px 20px',
          margin: '20px auto',
          maxWidth: '900px',
          borderRadius: '10px',
          textAlign: 'center',
          fontWeight: '600'
        }}>
          <span style={{ color: '#28A745', marginRight: '8px', fontSize: '20px' }}>●</span>
          {messageInscription}
        </div>
      )}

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

        {programme.motPresidentConseilScientifique && (programme.motPresidentConseilScientifique.texte || programme.motPresidentConseilScientifique.photo) && (
          <section className='message-section'>
            <div className='section-content'>
              <h2 className='section-title'>Le mot du Président du Conseil scientifique</h2>
              <div className='message-card'>
                {programme.motPresidentConseilScientifique.photo && <img src={programme.motPresidentConseilScientifique.photo} alt='Président du Conseil scientifique' className='message-photo' />}
                {programme.motPresidentConseilScientifique.texte && <p className='message-text'>{programme.motPresidentConseilScientifique.texte}</p>}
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
