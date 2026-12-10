import { useState, useEffect, type ChangeEvent } from 'react'
import { programmeInitial, type Programme } from './programme'
import { chargerProgramme, sauvegarderProgramme } from './lib/programmeService'
import { supabase } from './lib/supabase'

function Admin() {
  const [onglet, setOnglet] = useState('general')
  const [programme, setProgramme] = useState<Programme>(programmeInitial)
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState('')
  const [participants, setParticipants] = useState<any[]>([])
  const [chargementParticipants, setChargementParticipants] = useState(false)
  const [erreurParticipants, setErreurParticipants] = useState('')
  useEffect(() => {
    chargerProgramme()
      .then(setProgramme)
      .catch((error) => {
        console.error(error)
        setErreur('Impossible de charger le programme depuis Supabase.')
      })
      .finally(() => setChargement(false))
  }, [])
useEffect(() => {
  if (onglet !== 'participants') return

  const chargerParticipants = async () => {
    setChargementParticipants(true)
    setErreurParticipants('')

    try {
      const { data, error } = await supabase
        .from('attendees')
        .select('name, first_name, grade, specialty, establishment, phone, email, registered_at')
        .order('registered_at', { ascending: true })

      if (error) {
        console.error(error)
        setErreurParticipants('Impossible de charger la liste des participants.')
      } else {
        setParticipants(data ?? [])
      }
    } catch (error) {
      console.error(error)
      setErreurParticipants('Erreur de connexion à Supabase.')
    } finally {
      setChargementParticipants(false)
    }
  }

  chargerParticipants()
}, [onglet])

 
	const [nouvelObjectif, setNouvelObjectif] = useState('')
  const [indexEdition, setIndexEdition] = useState<number | null>(null)
  const [texteEdition, setTexteEdition] = useState('')
	const [interventionEdition, setInterventionEdition] = useState<number | null>(null)
const [horaireIntervention, setHoraireIntervention] = useState('')
const [titreIntervention, setTitreIntervention] = useState('')
const [nomIntervenant, setNomIntervenant] = useState('')
const [fonctionIntervenant, setFonctionIntervenant] = useState('')
const [photoIntervenant, setPhotoIntervenant] = useState('')
const [nomCoordinateur, setNomCoordinateur] = useState('')
const [prenomCoordinateur, setPrenomCoordinateur] = useState('')
const [atelierCoordinateur, setAtelierCoordinateur] = useState('')
const [photoCoordinateur, setPhotoCoordinateur] = useState('')
const [coordinateurEdition, setCoordinateurEdition] = useState<number | null>(null)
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
  const modifierCoordinateur = (id: number) => {
    const coordinateur = programme.coordinateursAtelier?.find(c => c.id === id)
    if (!coordinateur) return

    setCoordinateurEdition(id)
    setNomCoordinateur(coordinateur.nom)
    setPrenomCoordinateur(coordinateur.prenom)
    setAtelierCoordinateur(coordinateur.atelier)
    setPhotoCoordinateur(coordinateur.photo)
  }

  const supprimerCoordinateur = (id: number) => {
    if (!confirm('Voulez-vous vraiment supprimer ce coordinateur ?')) return

    setProgramme({
      ...programme,
      coordinateursAtelier: (programme.coordinateursAtelier ?? []).filter(c => c.id !== id)
    })

    if (coordinateurEdition === id) {
      setCoordinateurEdition(null)
      setNomCoordinateur('')
      setPrenomCoordinateur('')
      setAtelierCoordinateur('')
      setPhotoCoordinateur('')
    }
  }
	const ajouterCoordinateur = () => {
  if (!nomCoordinateur.trim() || !prenomCoordinateur.trim() || !atelierCoordinateur.trim()) {
    alert('Veuillez renseigner le nom, le prénom et l’atelier.')
    return
  }

  const nouveauCoordinateur = {
    id: coordinateurEdition ?? Date.now(),
    nom: nomCoordinateur.trim(),
    prenom: prenomCoordinateur.trim(),
    atelier: atelierCoordinateur.trim(),
    photo: photoCoordinateur
  }

  setProgramme({
    ...programme,
    coordinateursAtelier: coordinateurEdition !== null
      ? (programme.coordinateursAtelier ?? []).map(c =>
          c.id === coordinateurEdition ? nouveauCoordinateur : c
        )
      : [...(programme.coordinateursAtelier ?? []), nouveauCoordinateur]
  })

  setNomCoordinateur('')
  setPrenomCoordinateur('')
  setAtelierCoordinateur('')
  setPhotoCoordinateur('')
  setCoordinateurEdition(null)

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
    const enregistrer = async () => {
    try {
      await sauvegarderProgramme(programme)
      alert('Modifications enregistrées avec succès !')
    } catch (error) {
      console.error(error)
      alert("Erreur lors de l'enregistrement dans Supabase.")
    }
  }
  if (chargement) return <div>Chargement...</div>
  if (erreur) return <div>{erreur}</div>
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
  <button onClick={() => setOnglet('messages')}>
    Messages officiels
  </button>
  <button onClick={() => setOnglet('coordinateurs')}>
    Coordinateurs des ateliers
  </button>
  <button onClick={() => setOnglet('participants')}>
    Liste des participants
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
        {onglet === 'messages' && (
          <section>
            <h2>Messages officiels</h2>
            <div className='message-form'>
              <h3>Le mot du Directeur général de l'ANG</h3>
              <label>Texte du message</label>
              <textarea rows={8} value={programme.motDirecteurGeneral.texte} onChange={(e) => setProgramme({ ...programme, motDirecteurGeneral: { ...programme.motDirecteurGeneral, texte: e.target.value } })} />
              <label>Photo du Directeur général</label>
              <input type='file' accept='image/*' onChange={(e) => { const fichier = e.target.files?.[0]; if (!fichier) return; const lecteur = new FileReader(); lecteur.onload = () => setProgramme(prev => ({ ...prev, motDirecteurGeneral: { ...prev.motDirecteurGeneral, photo: String(lecteur.result) } })); lecteur.readAsDataURL(fichier) }} />
              {programme.motDirecteurGeneral.photo && <img src={programme.motDirecteurGeneral.photo} alt='Photo du Directeur général' style={{ maxWidth: '180px', marginTop: '10px' }} />}
            </div>
						<div className='message-form'>
  <h3>Le mot du Président du Conseil scientifique</h3>
  <label>Texte du message</label>
  <textarea
    rows={8}
    value={programme.motPresidentConseilScientifique.texte}
    onChange={(e) => setProgramme({
      ...programme,
      motPresidentConseilScientifique: {
        ...programme.motPresidentConseilScientifique,
        texte: e.target.value
      }
    })}
  />
  <label>Photo du Président du Conseil scientifique</label>
  <input
    type='file'
    accept='image/*'
    onChange={(e) => {
      const fichier = e.target.files?.[0]
      if (!fichier) return
      const lecteur = new FileReader()
      lecteur.onload = () => setProgramme(prev => ({
        ...prev,
        motPresidentConseilScientifique: {
          ...prev.motPresidentConseilScientifique,
          photo: String(lecteur.result)
        }
      }))
      lecteur.readAsDataURL(fichier)
    }}
  />
  {programme.motPresidentConseilScientifique.photo && (
    <img
      src={programme.motPresidentConseilScientifique.photo}
      alt='Photo du Président du Conseil scientifique'
      style={{ maxWidth: '180px', marginTop: '10px' }}
    />
  )}
</div>
            <div className='message-form'>
              <h3>Le mot du Chef du département médical de l'ANG</h3>
              <label>Texte du message</label>
              <textarea rows={8} value={programme.motChefDepartementMedical.texte} onChange={(e) => setProgramme({ ...programme, motChefDepartementMedical: { ...programme.motChefDepartementMedical, texte: e.target.value } })} />
              <label>Photo du Chef du département médical</label>
              <input type='file' accept='image/*' onChange={(e) => { const fichier = e.target.files?.[0]; if (!fichier) return; const lecteur = new FileReader(); lecteur.onload = () => setProgramme(prev => ({ ...prev, motChefDepartementMedical: { ...prev.motChefDepartementMedical, photo: String(lecteur.result) } })); lecteur.readAsDataURL(fichier) }} />
              {programme.motChefDepartementMedical.photo && <img src={programme.motChefDepartementMedical.photo} alt='Photo du Chef du département médical' style={{ maxWidth: '180px', marginTop: '10px' }} />}
            </div>
            <button onClick={enregistrer}>Enregistrer les messages officiels</button>
          </section>
        )}
        {onglet === 'coordinateurs' && (
          <section>
            <h2>Coordinateurs des ateliers</h2>

            <label>Nom</label>
            <input
              type="text"
              value={nomCoordinateur}
              onChange={(e) => setNomCoordinateur(e.target.value)}
              placeholder="Nom"
            />

            <label>Prénom</label>
            <input
              type="text"
              value={prenomCoordinateur}
              onChange={(e) => setPrenomCoordinateur(e.target.value)}
              placeholder="Prénom"
            />

            <label>Atelier coordonné</label>
            <input
              type="text"
              value={atelierCoordinateur}
              onChange={(e) => setAtelierCoordinateur(e.target.value)}
              placeholder="Intitulé de l'atelier"
            />

            <label>Photo du coordinateur</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const fichier = e.target.files?.[0]
                if (!fichier) return
                const lecteur = new FileReader()
                lecteur.onload = () => setPhotoCoordinateur(String(lecteur.result))
                lecteur.readAsDataURL(fichier)
              }}
            />

            {photoCoordinateur && (
              <img
                src={photoCoordinateur}
                alt="Aperçu du coordinateur"
                style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '50%' }}
              />
            )}

            <button onClick={ajouterCoordinateur}>
              Ajouter le coordinateur
            </button>

            <button onClick={enregistrer}>
              Enregistrer les coordinateurs
            </button>
            <h3>Liste des coordinateurs</h3>

            {(programme.coordinateursAtelier ?? []).map((coordinateur) => (
              <div key={coordinateur.id} style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '10px', borderRadius: '8px' }}>
                {coordinateur.photo && (
                  <img
                    src={coordinateur.photo}
                    alt={coordinateur.prenom + ' ' + coordinateur.nom}
                    style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '50%' }}
                  />
                )}

                <p><strong>{coordinateur.prenom} {coordinateur.nom}</strong></p>
                <p>{coordinateur.atelier}</p>

                <button onClick={() => modifierCoordinateur(coordinateur.id)}>
                  Modifier
                </button>

                <button onClick={() => supprimerCoordinateur(coordinateur.id)}>
                  Supprimer
                </button>
              </div>
            ))}
					</section>
        )}

{onglet === 'participants' && (
  <section>
    <style>{`
      @media print {
        @page {
          size: A4 landscape;
          margin: 12mm;
        }

        body * {
          visibility: hidden !important;
        }

        .print-area,
        .print-area * {
          visibility: visible !important;
        }

        .print-area {
          position: absolute;
          left: 0;
          top: 0;
          width: 100%;
          color: #222;
          background: white;
          font-family: Arial, sans-serif;
        }

        .print-area table {
          width: 100%;
          border-collapse: collapse;
          font-size: 10pt;
        }

        .print-area th,
        .print-area td {
          border: 1px solid #777;
          padding: 7px;
          text-align: left;
        }

        .print-area th {
          background: #e8f3f3 !important;
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }

        .print-area tr {
          break-inside: avoid;
        }

        .print-area thead {
          display: table-header-group;
        }
      }
    `}</style>

    <h2>Liste des participants</h2>

    {chargementParticipants && <p>Chargement des participants...</p>}
    {erreurParticipants && <p>{erreurParticipants}</p>}

    {!chargementParticipants && !erreurParticipants && (
      <>
        <p>Nombre total de participants : {participants.length}</p>

        <button
          onClick={() => window.print()}
          disabled={participants.length === 0}
        >
          Imprimer toute la liste
        </button>

        <div className="print-area">
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '25px',
            marginBottom: '20px'
          }}>
            <img
              src="https://dblyzlslakttmguuhupa.supabase.co/storage/v1/object/public/ang-photos/logo-ang.png"
              alt="Logo ANG"
              style={{ width: '90px', height: '90px', objectFit: 'contain' }}
            />
            <div style={{ textAlign: 'center' }}>
              <h2>AGENCE NATIONALE DES GREFFES</h2>
              <h3>Journée scientifique de l'ANG</h3>
              <p>17 décembre 2026</p>
            </div>
          </div>

          <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>
            LISTE DES PARTICIPANTS INSCRITS
          </h3>

          <p>Nombre total de participants : {participants.length}</p>

          <table>
            <thead>
              <tr>
                <th>N°</th>
                <th>Nom</th>
                <th>Prénom</th>
                <th>Établissement</th>
                <th>Grade</th>
								<th>Spécialité</th>
                <th>Téléphone</th>
              </tr>
            </thead>
            <tbody>
              {participants.map((participant, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{participant.name}</td>
                  <td>{participant.first_name}</td>
                  <td>{participant.establishment}</td>
                  <td>{participant.grade}</td>
                  <td>{participant.specialty}</td>
                  <td>{participant.phone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    )}
  </section>
)}

			</main>
    </div>
  )
}

export default Admin
