import { supabase } from './supabase'
import { programmeInitial, type Programme } from '../programme'

export async function chargerProgramme(): Promise<Programme> {
  const [
    eventResult,
    messagesResult,
    objectifsResult,
    interventionsResult,
    coordinateursResult
  ] = await Promise.all([
    supabase.from('event_info').select('*').eq('id', 1).maybeSingle(),
    supabase.from('institutional_messages').select('*'),
    supabase.from('objectives').select('*').order('position'),
    supabase.from('interventions').select('*').order('position'),
    supabase.from('coordinators').select('*').order('id')
  ])

  if (eventResult.error) throw eventResult.error
  if (messagesResult.error) throw messagesResult.error
  if (objectifsResult.error) throw objectifsResult.error
  if (interventionsResult.error) throw interventionsResult.error
  if (coordinateursResult.error) throw coordinateursResult.error

  const interventions = interventionsResult.data ?? []
  const interventionIds = interventions.map(item => item.id)

  let speakers: any[] = []

  if (interventionIds.length > 0) {
    const result = await supabase
      .from('speakers')
      .select('*')
      .in('intervention_id', interventionIds)
      .order('position')

    if (result.error) throw result.error
    speakers = result.data ?? []
  }

  const messages = messagesResult.data ?? []
  const messageDG = messages.find(item => item.kind === 'dg')
  const messageMedical = messages.find(item => item.kind === 'medical')
	const messageConseil = messages.find(item => item.kind === 'conseil_scientifique')

  return {
    titreJournee: eventResult.data?.title ?? programmeInitial.titreJournee,
    date: eventResult.data?.event_date ?? programmeInitial.date,
    theme: eventResult.data?.theme ?? programmeInitial.theme,
    imageFond: eventResult.data?.cover_photo ?? '',
    motDirecteurGeneral: {
      texte: messageDG?.content ?? '',
      photo: messageDG?.photo ?? ''
    },
		motPresidentConseilScientifique: {
  texte: messageConseil?.content ?? '',
  photo: messageConseil?.photo ?? ''
},
    motChefDepartementMedical: {
      texte: messageMedical?.content ?? '',
      photo: messageMedical?.photo ?? ''
    },
    objectifs: (objectifsResult.data ?? []).map(item => item.content),
    interventions: interventions.map(item => ({
      id: Number(item.id),
      horaire: item.time_slot,
      titre: item.title,
      intervenants: speakers
        .filter(speaker => speaker.intervention_id === item.id)
        .map(speaker => ({
          id: Number(speaker.id),
          nom: speaker.name,
          fonction: speaker.role ?? '',
          photo: speaker.photo ?? ''
        }))
    })),
    coordinateursAtelier: (coordinateursResult.data ?? []).map(item => ({
      id: Number(item.id),
      nom: item.name,
      prenom: item.first_name,
      atelier: item.workshop,
      photo: item.photo ?? ''
    }))
  }
}

export async function sauvegarderProgramme(programme: Programme): Promise<void> {
  const { error: eventError } = await supabase
    .from('event_info')
    .upsert({
      id: 1,
      title: programme.titreJournee,
      event_date: programme.date,
      theme: programme.theme,
      cover_photo: programme.imageFond
    })

  if (eventError) throw eventError

  const messages = [
    {
      kind: 'dg',
      content: programme.motDirecteurGeneral.texte,
      photo: programme.motDirecteurGeneral.photo
    },
		{
  kind: 'conseil_scientifique',
  content: programme.motPresidentConseilScientifique.texte,
  photo: programme.motPresidentConseilScientifique.photo
},
    {
      kind: 'medical',
      content: programme.motChefDepartementMedical.texte,
      photo: programme.motChefDepartementMedical.photo
    }
  ]

  for (const message of messages) {
    const { data: existing } = await supabase
      .from('institutional_messages')
      .select('id')
      .eq('kind', message.kind)
      .maybeSingle()

    const { error } = existing
      ? await supabase.from('institutional_messages').update(message).eq('id', existing.id)
      : await supabase.from('institutional_messages').insert(message)

    if (error) throw error
  }

  const { error: deleteObjectivesError } = await supabase
    .from('objectives')
    .delete()
    .gte('position', 0)

  if (deleteObjectivesError) throw deleteObjectivesError

  if (programme.objectifs.length > 0) {
    const { error } = await supabase.from('objectives').insert(
      programme.objectifs.map((content, position) => ({ content, position }))
    )
    if (error) throw error
  }

  const { data: oldInterventions, error: oldInterventionsError } = await supabase
    .from('interventions')
    .select('id')

  if (oldInterventionsError) throw oldInterventionsError

  const oldIds = (oldInterventions ?? []).map(item => item.id)

  if (oldIds.length > 0) {
    const { error } = await supabase.from('speakers').delete().in('intervention_id', oldIds)
    if (error) throw error
  }

  const { error: deleteInterventionsError } = await supabase
    .from('interventions')
    .delete()
    .gte('position', 0)

  if (deleteInterventionsError) throw deleteInterventionsError

  for (const [position, intervention] of programme.interventions.entries()) {
    const { data, error } = await supabase
      .from('interventions')
      .insert({
        time_slot: intervention.horaire,
        title: intervention.titre,
        position
      })
      .select('id')
      .single()

    if (error) throw error

    if (intervention.intervenants.length > 0) {
      const { error: speakersError } = await supabase.from('speakers').insert(
        intervention.intervenants.map((speaker, speakerPosition) => ({
          intervention_id: data.id,
          name: speaker.nom,
          role: speaker.fonction,
          photo: speaker.photo,
          position: speakerPosition
        }))
      )

      if (speakersError) throw speakersError
    }
  }

  const { error: deleteCoordinatorsError } = await supabase
    .from('coordinators')
    .delete()
    .gte('id', 0)

  if (deleteCoordinatorsError) throw deleteCoordinatorsError

  if (programme.coordinateursAtelier.length > 0) {
    const { error } = await supabase.from('coordinators').insert(
      programme.coordinateursAtelier.map(coordinator => ({
        name: coordinator.nom,
        first_name: coordinator.prenom,
        workshop: coordinator.atelier,
        photo: coordinator.photo
      }))
    )
    if (error) throw error
  }
}
