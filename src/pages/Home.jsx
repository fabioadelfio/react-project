import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import HeroBanner from '../components/HeroBanner';
import MovieRow from '../components/MovieRow';
import LoadingSpinner from '../components/LoadingSpinner';
import { filmAPI } from '../services/api';
import { safeArray, sortFilmsByRating, sortFilmsByYear } from '../utils/dataHelpers';

const Home = () => {
  const [featuredFilm, setFeaturedFilm] = useState(null);
  const [popularFilms, setPopularFilms] = useState([]);
  const [recentFilms, setRecentFilms] = useState([]);
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const [filmsResponse, genresResponse] = await Promise.all([
          filmAPI.getFilms(),
          filmAPI.getGenres()
        ]);

        const filmsData = filmsResponse.data || [];
        const genresData = genresResponse.data || [];
        
        // Converti in array sicuro
        const filmsArray = safeArray(filmsData);
        
        // Film in evidenza (il più votato)
        const featured = filmsArray.length > 0 
          ? sortFilmsByRating(filmsArray)[0] 
          : null;
        setFeaturedFilm(featured);
        
        // Film popolari (top 4 per rating)
        setPopularFilms(sortFilmsByRating(filmsArray).slice(0, 4));
        
        // Film recenti (top 4 per anno)
        setRecentFilms(sortFilmsByYear(filmsArray).slice(0, 4));
        
        // Generi
        const shuffledGenres = [...safeArray(genresData)].sort(() => 0.5 - Math.random());
        setGenres(shuffledGenres.slice(0, 4));

      } catch (error) {
        console.error('Error fetching data:', error);
        setError('Errore nel caricamento dei dati');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleMoreInfo = (filmId) => {
    navigate(`/film/${filmId}`);
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="alert alert-danger text-center" role="alert">{error}</div>;

  return (
    <div className="netflix-bg">
      <HeroBanner 
        featuredFilm={featuredFilm} 
        onMoreInfo={handleMoreInfo}
      />
      
      <div className="content container py-5">

      {/* Popolari */}
      <div className="row justify-content-center mb-5">
        <div className="col-lg-10">
          <MovieRow
            title="Popolari su CINEMAX"
            movies={popularFilms.slice(0, 4)}
            onMovieClick={handleMoreInfo}
          />
        </div>
      </div>

      {/* Nuove uscite */}
      <div className="row justify-content-center mb-5">
        <div className="col-lg-10">
          <MovieRow
            title="Nuove uscite"
            movies={recentFilms.slice(0, 4)}
            onMovieClick={handleMoreInfo}
          />
        </div>
      </div>

      {/* Generi */}
      <div className="row justify-content-center mb-5">
        <div className="col-lg-10">
          <div className="row g-4">
            {genres.map((genre, index) => (
              <div key={genre.id} className="col-md-6">
                <div 
                  className="genre-card p-3 text-center bg-dark text-white rounded"
                  style={{ cursor: 'pointer', minHeight: '120px' }}
                  onClick={() => navigate(`/genre/${genre.id}`)}
                >
                  <h5>{genre.name}</h5>
                  <p className="text-light small">{genre.description?.substring(0, 50)}...</p>
                </div>
              </div>
            ))}

            {/* Pulsante Vedi tutti sotto */}
            <div className="col-12 d-flex justify-content-center mt-4">
              <div
                className="genre-card p-3 text-center bg-danger text-white rounded"
                style={{ cursor: 'pointer', minWidth: '150px' }}
                onClick={() => navigate(`/genres`)}
              >
                <h5>Vedi tutti</h5>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
};

export default Home;