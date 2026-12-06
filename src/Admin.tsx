import { useState, type ChangeEvent } from 'react'
import { programmeInitial, type Programme } from './programme'

function Admin() {
  const [onglet, setOnglet] = useState('general')

  const [programme, setProgramme] = useState<Programme>(() => {
    const sauvegarde = localStorage.getItem('programmeANG')

    if (sauvegarde) {
      try {
        return JSON.parse(sauvegarde) as Programme
      } catch {
        return programmeInitial
      }
    }

    return programmeInitial
  })

  const [nouvelObjectif, setNouvelObjectif] = useState('')
  const [indexEdition, setIndexEdition] = useState<number | null>(null)
  const [texteEdition, setTexteEdition] = useState('')
	const [interventionEdition, setInterventionEdition] = useState<number | null>(null)
const [horaireIntervention, setHoraireIntervention] = useState('')
const [titreIntervention, setTitreIntervention] = useState('')
const [nomIntervenant, setNomIntervenant] = useState('')
const [fonctionIntervenant, setFonctionIntervenant] = useState('')
const [photoIntervenant, setPhotoIntervenant] = useState('')

  const modifier = (
    champ: 'titreJournee' | 'date' | 'theme',
    valeur: string
  ) => {
    setProgramme({ ...programme, [champ]: valeur })
  }

  const choisirImage = (event: ChangeEvent<HTMLInputElement>) => {
    const fichier = event.target.files?.[0]
    if (!fichier) return

    const lecteur = new FileReader()

    lecteur.onload = () => {
      setProgramme({
        ...programme,
        imageFond: String(lecteur.result)
      })
    }

    lecteur.readAsDataURL(fichier)
  }

  const ajouterObjectif = () => {
    const texte = nouvelObjectif.trim()
    if (!texte) return

    setProgramme({
      ...programme,
      objectifs: [...programme.objectifs, texte]
    })

    setNouvelObjectif('')
  }

  const commencerModification = (index: number) => {
    setIndexEdition(index)
    setTexteEdition(programme.objectifs[index])
  }

  const enregistrerModification = () => {
    if (indexEdition === null || !texteEdition.trim()) return

    const objectifs = [...programme.objectifs]
    objectifs[indexEdition] = texteEdition.trim()

    setProgramme({ ...programme, objectifs })
    setIndexEdition(null)
    setTexteEdition('')
  }

  const supprimerObjectif = (index: number) => {
    if (!window.confirm('Supprimer cet objectif ?')) return

    setProgramme({
      ...programme,
      objectifs: programme.objectifs.filter((_, i) => i !== index)
    })
  }

  const deplacerObjectif = (index: number, direction: number) => {
    const destination = index + direction

    if (destination < 0 || destination >= programme.objectifs.length) return

    const objectifs = [...programme.objectifs]
    const temporaire = objectifs[index]
    objectifs[index] = objectifs[destination]
    objectifs[destination] = temporaire

    setProgramme({ ...programme, objectifs })
  }
const ajouterIntervention = () => {
  if (!horaireIntervention.trim() || !titreIntervention.trim()) {
    alert('Veuillez renseigner l’horaire et le titre.')
    return
  }

  const nouvelleIntervention = {
    id: Date.now(),
    horaire: horaireIntervention.trim(),
    titre: titreIntervention.trim(),
    intervenants: nomIntervenant.trim()
      ? [{
          id: Date.now() + 1,
          nom: nomIntervenant.trim(),
          fonction: fonctionIntervenant.trim(),
          photo: photoIntervenant
        }]
      : []
  }

  setProgramme({
    ...programme,
    interventions: [...programme.interventions, nouvelleIntervention]
  })

  setHoraireIntervention('')
  setTitreIntervention('')
  setNomIntervenant('')
  setFonctionIntervenant('')
  setPhotoIntervenant('')
  setInterventionEdition(null)
}

const commencerModificationIntervention = (index: number) => {
  const intervention = programme.interventions[index]
  setInterventionEdition(index)
  setHoraireIntervention(intervention.horaire)
  setTitreIntervention(intervention.titre)
}

const enregistrerIntervention = () => {
  if (interventionEdition === null) return
  if (!horaireIntervention.trim() || !titreIntervention.trim()) return

  const interventions = [...programme.interventions]

  interventions[interventionEdition] = {
    ...interventions[interventionEdition],
    horaire: horaireIntervention.trim(),
    titre: titreIntervention.trim()
  }

  setProgramme({ ...programme, interventions })
  setInterventionEdition(null)
  setHoraireIntervention('')
  setTitreIntervention('')
}

const supprimerIntervention = (index: number) => {
  if (!window.confirm('Supprimer cette intervention ?')) return

  setProgramme({
    ...programme,
    interventions: programme.interventions.filter((_, i) => i !== index)
  })
}

const deplacerIntervention = (index: number, direction: number) => {
  const destination = index + direction

  if (destination < 0 || destination >= programme.interventions.length) return

  const interventions = [...programme.interventions]
  const temporaire = interventions[index]
  interventions[index] = interventions[destination]
  interventions[destination] = temporaire

  setProgramme({ ...programme, interventions })
}

const ajouterIntervenant = (index: number) => {
  if (!nomIntervenant.trim()) {
    alert('Veuillez renseigner le nom de l’intervenant.')
    return
  }

  const interventions = [...programme.interventions]

  interventions[index] = {
    ...interventions[index],
    intervenants: [
      ...interventions[index].intervenants,
      {
        id: Date.now(),
        nom: nomIntervenant.trim(),
        fonction: fonctionIntervenant.trim(),
        photo: photoIntervenant
      }
    ]
  }

  setProgramme({ ...programme, interventions })
  setNomIntervenant('')
  setFonctionIntervenant('')
  setPhotoIntervenant('')
}

const supprimerIntervenant = (index: number, id: number) => {
  const interventions = [...programme.interventions]

  interventions[index] = {
    ...interventions[index],
    intervenants: interventions[index].intervenants.filter(
      intervenant => intervenant.id !== id
    )
  }

  setProgramme({ ...programme, interventions })
}

const choisirPhotoIntervenant = (event: ChangeEvent<HTMLInputElement>) => {
  const fichier = event.target.files?.[0]
  if (!fichier) return

  const lecteur = new FileReader()

  lecteur.onload = () => {
    setPhotoIntervenant(String(lecteur.result))
  }

  lecteur.readAsDataURL(fichier)
}
  const enregistrer = () => {
    localStorage.setItem('programmeANG', JSON.stringify(programme))
    alert('Modifications enregistrées avec succès !')
  }

  return (
    <div className="admin-container">
      <header className="admin-header">
        <h1>Administration du programme</h1>
        <p>Agence nationale des greffes</p>
      </header>

      <nav className="admin-nav">
        <button onClick={() => setOnglet('general')}>
          Informations générales
        </button>
        <button onClick={() => setOnglet('objectifs')}>
          Objectifs
        </button>
        <button onClick={() => setOnglet('programme')}>
          Programme
        </button>
      </nav>

      <main className="admin-content">
        {onglet === 'general' && (
          <section>
            <h2>Informations générales</h2>

            <label>Titre de la journée</label>
            <input
              type="text"
              value={programme.titreJournee}
              onChange={(e) => modifier('titreJournee', e.target.value)}
            />

            <label>Date de la journée</label>
            <input
              type="text"
              value={programme.date}
              onChange={(e) => modifier('date', e.target.value)}
            />

            <label>Thème scientifique</label>
            <textarea
              value={programme.theme}
              onChange={(e) => modifier('theme', e.target.value)}
              rows={3}
            />

            <label>Image de couverture</label>
            <input type="file" accept="image/*" onChange={choisirImage} />

            {programme.imageFond && (
              <img
                src={programme.imageFond}
                alt="Aperçu de la couverture"
                style={{ width: '100%', maxHeight: '250px', objectFit: 'cover' }}
              />
            )}

            <button onClick={enregistrer}>
              Enregistrer les informations
            </button>
          </section>
        )}

        {onglet === 'objectifs' && (
          <section>
            <h2>Gestion des objectifs</h2>
            <p>Ajoute, modifie, supprime et organise les objectifs de la journée.</p>

            <div className="admin-objectifs-ajout">
              <label>Nouvel objectif</label>
              <textarea
                value={nouvelObjectif}
                onChange={(e) => setNouvelObjectif(e.target.value)}
                placeholder="Écris le nouvel objectif..."
                rows={3}
              />
              <button onClick={ajouterObjectif}>
                Ajouter un objectif
              </button>
            </div>

            <h3>Liste des objectifs</h3>

            {programme.objectifs.map((objectif, index) => (
              <div className="admin-objectif" key={index}>
                {indexEdition === index ? (
                  <>
                    <textarea
                      value={texteEdition}
                      onChange={(e) => setTexteEdition(e.target.value)}
                      rows={3}
                    />
                    <button onClick={enregistrerModification}>Enregistrer</button>
                    <button onClick={() => setIndexEdition(null)}>Annuler</button>
                  </>
                ) : (
                  <>
                    <p>{objectif}</p>
                    <div className="admin-objectif-actions">
                      <button onClick={() => commencerModification(index)}>
                        Modifier
                      </button>
                      <button onClick={() => supprimerObjectif(index)}>
                        Supprimer
                      </button>
                      <button
                        onClick={() => deplacerObjectif(index, -1)}
                        disabled={index === 0}
                      >
                        ↑
                      </button>
                      <button
                        onClick={() => deplacerObjectif(index, 1)}
                        disabled={index === programme.objectifs.length - 1}
                      >
                        ↓
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}

            <button onClick={enregistrer}>
              Enregistrer tous les objectifs
            </button>
          </section>
        )}

{onglet === 'programme' && (
  <section>
    <h2>Gestion du programme chronologique</h2>

    <h3>{interventionEdition === null ? 'Ajouter une intervention' : 'Modifier une intervention'}</h3>

    <label>Horaire</label>
    <input
      type="text"
      value={horaireIntervention}
      onChange={(e) => setHoraireIntervention(e.target.value)}
      placeholder="Exemple : 09:00 - 09:30"
    />

    <label>Titre de l'intervention</label>
    <textarea
      value={titreIntervention}
      onChange={(e) => setTitreIntervention(e.target.value)}
      placeholder="Titre de la conférence ou de la session..."
      rows={3}
    />

    <button onClick={interventionEdition === null ? ajouterIntervention : enregistrerIntervention}>
      {interventionEdition === null ? 'Ajouter l’intervention' : 'Enregistrer les modifications'}
    </button>

    {interventionEdition !== null && (
      <button onClick={() => {
        setInterventionEdition(null)
        setHoraireIntervention('')
        setTitreIntervention('')
      }}>
        Annuler
      </button>
    )}

    <hr />

    <h3>Interventions programmées</h3>

    {programme.interventions.map((intervention, index) => (
      <div key={intervention.id} className="admin-objectif">
        <h3>{intervention.horaire}</h3>
        <p>{intervention.titre}</p>

        <div className="admin-objectif-actions">
          <button onClick={() => commencerModificationIntervention(index)}>
            Modifier
          </button>
          <button onClick={() => supprimerIntervention(index)}>
            Supprimer
          </button>
          <button
            onClick={() => deplacerIntervention(index, -1)}
            disabled={index === 0}
          >
            ↑
          </button>
          <button
            onClick={() => deplacerIntervention(index, 1)}
            disabled={index === programme.interventions.length - 1}
          >
            ↓
          </button>
        </div>

        <h4>Intervenants</h4>

        {intervention.intervenants.map(intervenant => (
          <div key={intervenant.id}>
            {intervenant.photo && (
              <img
                src={intervenant.photo}
                alt={intervenant.nom}
                style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: '50%' }}
              />
            )}
            <p><strong>{intervenant.nom}</strong></p>
            <p>{intervenant.fonction}</p>
            <button onClick={() => supprimerIntervenant(index, intervenant.id)}>
              Supprimer cet intervenant
            </button>
          </div>
        ))}

        <h4>Ajouter un intervenant</h4>

        <label>Nom</label>
        <input
          type="text"
          value={nomIntervenant}
          onChange={(e) => setNomIntervenant(e.target.value)}
          placeholder="Nom et prénom"
        />

        <label>Fonction</label>
        <input
          type="text"
          value={fonctionIntervenant}
          onChange={(e) => setFonctionIntervenant(e.target.value)}
          placeholder="Fonction ou spécialité"
        />

        <label>Photo</label>
        <input
          type="file"
          accept="image/*"
          onChange={choisirPhotoIntervenant}
        />

        {photoIntervenant && (
          <img
            src={photoIntervenant}
            alt="Aperçu de la photo"
            style={{ width: '90px', height: '90px', objectFit: 'cover', borderRadius: '50%' }}
          />
        )}

        <button onClick={() => ajouterIntervenant(index)}>
          Ajouter cet intervenant
        </button>
      </div>
    ))}

    <button onClick={enregistrer}>
      Enregistrer tout le programme
    </button>
  </section>
)}
      </main>
    </div>
  )
}

export default Admin
