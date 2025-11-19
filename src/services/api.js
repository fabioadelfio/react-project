import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Interceptor per estrarre i dati dalla risposta
api.interceptors.response.use(
  (response) => {
    // Estrai i dati dalla risposta strutturata
    return response.data;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const filmAPI = {
  // Film
  getFilms: () => api.get('/films'),
  getFilm: (id) => api.get(`/films/${id}`),
  getFeaturedFilms: () => api.get('/films/featured'),
  getRelatedFilms: (id) => api.get(`/films/${id}/related`),
  getFilmsByYear: (year) => api.get(`/films/year/${year}`),
  getFilmStats: () => api.get('/films/stats'),
  
  // Generi
  getGenres: () => api.get('/genres'),
  getGenre: (id) => api.get(`/genres/${id}`),
  getGenreFilms: (id) => api.get(`/genres/${id}/films`),
  getGenreStats: () => api.get('/genres/stats'),
  
  // Attori
  getActors: () => api.get('/actors'),
  getActor: (id) => api.get(`/actors/${id}`),
  getActorFilms: (id) => api.get(`/actors/${id}/films`),
  getActorStats: () => api.get('/actors/stats'),
  
  // Ricerca
  searchFilms: (query) => api.get(`/search?q=${query}`),
  advancedSearch: (params) => api.get('/search/advanced', { params }),
};

// Funzione di test per verificare la connessione
export const testConnection = async () => {
  try {
    const response = await api.get('/health');
    return { success: true, data: response };
  } catch (error) {
    return { 
      success: false, 
      error: error.response?.data || error.message 
    };
  }
};

export default api;