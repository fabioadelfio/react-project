import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import MovieCard from '../components/MovieCard';
import { filmAPI } from '../services/api';
import { safeArray } from '../utils/dataHelpers';

const GenreDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [genre, setGenre] = useState(null);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

 useEffect(() => {
  const fetchGenreMovies = async () => {
    try {
      setLoading(true);

      const response = await filmAPI.getGenreFilms(id);

      // Controllo sicurezza per evitare undefined
      const genreData = response?.data?.genre || null;
      const filmsData = response?.data?.films || [];

      setGenre(genreData);
      setMovies(filmsData);

    } catch (err) {
      console.error(err);
      setError('Errore nel caricamento dei film di questo genere');
    } finally {
      setLoading(false);
    }
  };

  fetchGenreMovies();
}, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="container mt-5 text-center text-white">{error}</div>;

  return (
    <div className="min-vh-100 bg-dark text-white" style={{ paddingTop: '80px' }}>
      <div className="container">
        <h1 className="display-4 mb-4">{genre?.name}</h1>
        {genre?.description && <p className="lead mb-4">{genre.description}</p>}

        {movies.length === 0 ? (
          <div className="text-center py-5">
            <i className="fas fa-film fa-3x text-muted mb-3"></i>
            <h4>Nessun film trovato</h4>
            <p className="text-muted">Torna alla lista dei generi per vedere altri film</p>
          </div>
        ) : (
          <div className="row g-4">
            {movies.map((movie) => (
              <div key={movie.id} className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                <MovieCard item={movie} type="film" onClick={() => navigate(`/film/${movie.id}`)} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default GenreDetailPage;
