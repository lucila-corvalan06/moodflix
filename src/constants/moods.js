// MOODS A GENEROS //
export const moods = [
  {
    id: 'llorar',
    label: 'Quiero llorar',
    icon: 'CloudRain',
    genres: [18], // Drama
    excludeGenres: []
  },
  {
    id: 'reir',
    label: 'Necesito reírme',
    icon: 'Laugh',
    genres: [35], // Comedia
    excludeGenres: []
  },
  {
    id: 'pensar',
    label: 'Algo que me deje pensando',
    icon: 'Brain',
    genres: [18, 9648, 878], // Drama, Misterio, Ciencia ficción
    excludeGenres: []
  },
  {
    id: 'suspenso',
    label: 'Suspenso sin terror',
    icon: 'Eye',
    genres: [53], // Thriller
    excludeGenres: [27] // Terror
  },
  {
    id: 'pareja',
    label: 'Para ver en pareja',
    icon: 'Heart',
    genres: [10749, 35], // Romance, Comedia
    excludeGenres: []
  },
  {
    id: 'liviano',
    label: 'No quiero pensar mucho',
    icon: 'Popcorn',
    genres: [28, 12], // Acción, Aventura
    excludeGenres: []
  }
]