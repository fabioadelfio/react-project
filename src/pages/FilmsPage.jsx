import React, { useState, useEffect } from 'react';
import MovieCard from '../components/MovieCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { filmAPI } from '../services/api';
import { extractData, safeArray } from '../utils/dataHelpers';

const FilmsPage = () => {
  const [films, setFilms] = useState([]);
  const [filteredFilms, setFilteredFilms] = useState([]);
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Filtri e ordinamento
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [sortBy, setSortBy] = useState('rating');
  const [sortOrder, setSortOrder] = useState('desc');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const [filmsResponse, genresResponse] = await Promise.all([
          filmAPI.getFilms(),
          filmAPI.getGenres()
        ]);
        
        setFilms(filmsResponse.data || []);
      setGenres(genresResponse.data || []);

      } catch (error) {
        setError('Errore nel caricamento dei film: ' + (error.message || 'Unknown error'));
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    // Applica filtri e ordinamento
    let result = [...films];

    // Filtro per genere
    if (selectedGenre !== 'all') {
      result = result.filter(film => 
        film.genres && film.genres.some(genre => genre.id == selectedGenre)
      );
    }

    // Filtro per ricerca
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(film =>
        film.title.toLowerCase().includes(term) ||
        film.director.toLowerCase().includes(term) ||
        film.plot.toLowerCase().includes(term)
      );
    }

    // Ordinamento
    result.sort((a, b) => {
      let valueA, valueB;
      
      switch (sortBy) {
        case 'title':
          valueA = a.title || '';
          valueB = b.title || '';
          break;
        case 'year':
          valueA = a.year || 0;
          valueB = b.year || 0;
          break;
        case 'rating':
          valueA = a.rating || 0;
          valueB = b.rating || 0;
          break;
        default:
          valueA = a.rating || 0;
          valueB = b.rating || 0;
      }

      if (typeof valueA === 'string') {
        return sortOrder === 'asc' 
          ? valueA.localeCompare(valueB)
          : valueB.localeCompare(valueA);
      } else {
        return sortOrder === 'asc' 
          ? valueA - valueB
          : valueB - valueA;
      }
    });

    setFilteredFilms(result);
  }, [films, selectedGenre, sortBy, sortOrder, searchTerm]);

  const handleMovieClick = (filmId) => {
    window.location.href = `/film/${filmId}`;
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="container mt-5 text-center text-white">{error}</div>;

  return (
    <div className="min-vh-100 bg-dark text-white" style={{ paddingTop: '100px' }}>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <h1 className="display-4 mb-4">Tutti i Film</h1>
            
            {/* Barra di ricerca */}
            <div className="row mb-4">
              <div className="col-md-6">
                <div className="input-group">
                  <input
                    type="text"
                    className="form-control bg-secondary text-white border-0"
                    placeholder="Cerca film..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <button className="btn btn-danger" type="button">
                    <i className="fas fa-search"></i>
                  </button>
                </div>
              </div>
            </div>

            {/* Filtri e ordinamento */}
            <div className="row mb-4">
              <div className="col-md-3 mb-2">
                <select
                  className="form-select bg-secondary text-white border-0"
                  value={selectedGenre}
                  onChange={(e) => setSelectedGenre(e.target.value)}
                >
                  <option value="all">Tutti i generi</option>
                  {genres.map(genre => (
                    <option key={genre.id} value={genre.id}>
                      {genre.name}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="col-md-3 mb-2">
                <select
                  className="form-select bg-secondary text-white border-0"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="rating">Valutazione</option>
                  <option value="title">Titolo</option>
                  <option value="year">Anno</option>
                </select>
              </div>
              
              <div className="col-md-3 mb-2">
                <select
                  className="form-select bg-secondary text-white border-0"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                >
                  <option value="desc">Discendente</option>
                  <option value="asc">Ascendente</option>
                </select>
              </div>

              <div className="col-md-3 mb-2">
                <span className="badge bg-primary fs-6">
                  {filteredFilms.length} film trovati
                </span>
              </div>
            </div>

            {/* Griglia Film */}
            <div className="row">
              {filteredFilms.map((film) => (
                <div key={film.id} className="col-xl-3 col-lg-4 col-md-6 col-sm-6 mb-4">
                  <MovieCard 
                    item={film} 
                    type="film" 
                    onClick={() => handleMovieClick(film.id)}
                  />
                </div>
              ))}
            </div>

            {filteredFilms.length === 0 && (
              <div className="text-center py-5">
                <i className="fas fa-film fa-3x text-muted mb-3"></i>
                <h4>Nessun film trovato</h4>
                <p className="text-light">Prova a modificare i filtri di ricerca</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilmsPage;