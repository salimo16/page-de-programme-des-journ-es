export type Intervenant = {
  id: number
  nom: string
  fonction: string
  photo: string
}

export type Intervention = {
  id: number
  horaire: string
  titre: string
  intervenants: Intervenant[]
}

export type MessageInstitutionnel = {
  texte: string
  photo: string
}
export type CoordinateurAtelier = {
  id: number
  nom: string
  prenom: string
  atelier: string
  photo: string
}

export type Programme = {
  titreJournee: string
  date: string
  theme: string
  imageFond: string
  motDirecteurGeneral: MessageInstitutionnel
  motChefDepartementMedical: MessageInstitutionnel
	motPresidentConseilScientifique: MessageInstitutionnel
  objectifs: string[]
  interventions: Intervention[]
  coordinateursAtelier: CoordinateurAtelier[]
}

export const programmeInitial: Programme = {
  titreJournee: "Journée scientifique de l'ANG",
  date: "17 Décembre 2026",
  theme: "L'importance de la vaccination après une greffe rénale",
  imageFond: "",
  motDirecteurGeneral: { texte: "", photo: "" },
  motChefDepartementMedical: { texte: "", photo: "" },
	motPresidentConseilScientifique: { texte: "", photo: "" },
coordinateursAtelier: [],

  objectifs: [
    "Sensibiliser à l'importance cruciale de la vaccination chez les patients transplantés rénaux.",
    "Présenter les dernières recommandations et avancées scientifiques en matière de vaccination post-greffe.",
    "Échanger sur les stratégies d'optimisation des couvertures vaccinales et de gestion des risques.",
    "Renforcer la collaboration entre professionnels de santé pour une meilleure prise en charge."
  ],

  interventions: [
    {
      id: 1,
      horaire: "09:00 - 09:30",
      titre: "Ouverture de la journée et mot de bienvenue",
      intervenants: [
        { id: 1, nom: "Pr. Jean Dupont", fonction: "Directeur de l'ANG", photo: "" }
      ]
    },
    {
      id: 2,
      horaire: "09:30 - 10:30",
      titre: "Conférence plénière : Enjeux de la vaccination chez le transplanté rénal",
      intervenants: [
        { id: 2, nom: "Dr. Sophie Martin", fonction: "Néphrologue, CHU Paris", photo: "" }
      ]
    },
    {
      id: 3,
      horaire: "10:30 - 11:00",
      titre: "Pause-café et échanges",
      intervenants: []
    },
    {
      id: 4,
      horaire: "11:00 - 12:00",
      titre: "Table ronde : Stratégies vaccinales adaptées et cas cliniques",
      intervenants: [
        { id: 3, nom: "Pr. Marc Dubois", fonction: "Immunologue", photo: "" },
        { id: 4, nom: "Dr. Anne Leroy", fonction: "Infectiologue", photo: "" }
      ]
    },
    {
      id: 5,
      horaire: "12:00 - 12:30",
      titre: "Session de questions-réponses et clôture",
      intervenants: [
        { id: 5, nom: "Modérateurs : Pr. Dupont, Dr. Martin", fonction: "", photo: "" }
      ]
    }
  ]
}
