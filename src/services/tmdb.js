const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const BASE_URL = `https://api.themoviedb.org/3`
const LANGUAGE = `es-AR`

async function fetchTMDB(endpoint, params = {}) {
    const url = new URL(`${BASE_URL}${endpoint}`)
    url.searchParams.set(`api_key`, API_KEY)
    url.searchParams.set(`language`, LANGUAGE)

    Object.entries(params).forEach(([key, value]) => {
        if(value !== undefined && value !== null && value !== ``){
            url.searchParams.set(key, value)
        }
    })

    const response = await fetch(url)

    if(!response.ok) {
        throw new Error(`Error en la petición a TMDB: ${response.status}`)
    }

    return response.json()
}

//Pelis populares para home
export function getPopularMovies(page = 1){
    return fetchTMDB(`/movie/popular`, {page})
}

//Buscar pelí por título
export function searchMovies(query, page = 1){
    return fetchTMDB(`/search/movie`, {query, page})
}

//Descubrir pelí por género, usado para el filtro de mood
export function discoverByGenres(genreIds = [], excludeGenreIds = [], page = 1){
    return fetchTMDB(`/discover/movie`, {
        with_genres: genreIds.join(`,`),
        without_genres: excludeGenreIds.join(`,`),
        page,
        sort_by: `popularity.desc`
    })
}

//Detalle de un pelí por id
export function getMovieDetails(id){
    return fetchTMDB(`/movie/${id}`)
}

//Dónde ver la pelí (plataformas)
export function getWatchProviders(id){
    return fetchTMDB(`/movie/${id}/watch/providers`)
}

//Lista de géneros
export function getGenres(){
    return fetchTMDB(`/genre/movie/list`)
}