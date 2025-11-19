// Funzioni helper per gestire i dati dalle API

/**
 * Estrae i dati dalla risposta API
 * Supporta diversi formati di risposta
 */
export const extractData = (response) => {
  if (!response) return null;
  
  // Se la risposta ha una proprietà 'data'
  if (response.data.data !== undefined) {
    return response.data.data;
  }
  
  // Se la risposta è già i dati
  return response;
};

/**
 * Converte i dati in un array sicuro
 */
export const safeArray = (data) => {
  if (Array.isArray(data)) return data;
  if (data && typeof data === 'object') return [data];
  return [];
};

/**
 * Ordina un array di film per rating
 */
export const sortFilmsByRating = (films, order = 'desc') => {
  const sorted = [...films].sort((a, b) => {
    const ratingA = a.rating || 0;
    const ratingB = b.rating || 0;
    return order === 'desc' ? ratingB - ratingA : ratingA - ratingB;
  });
  return sorted;
};

/**
 * Ordina un array di film per anno
 */
export const sortFilmsByYear = (films, order = 'desc') => {
  const sorted = [...films].sort((a, b) => {
    const yearA = a.year || 0;
    const yearB = b.year || 0;
    return order === 'desc' ? yearB - yearA : yearA - yearB;
  });
  return sorted;
};

/**
 * Filtra i film per rating minimo
 */
export const filterFilmsByMinRating = (films, minRating = 0) => {
  return films.filter(film => (film.rating || 0) >= minRating);
};

/**
 * Filtra i film per range di anni
 */
export const filterFilmsByYearRange = (films, startYear, endYear) => {
  return films.filter(film => {
    const year = film.year || 0;
    return year >= startYear && year <= endYear;
  });
};