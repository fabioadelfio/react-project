import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import { filmAPI } from '../services/api';

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [film, setFilm] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFilm = async () => {
      try {
        setLoading(true);
        const response = await filmAPI.getFilm(id);

        // adattiamo per sicurezza alla struttura backend
        const filmData = response?.data?.data || response?.data;
        setFilm(filmData);
      } catch (error) {
        console.error('Error fetching film:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFilm();
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (!film) return <div>Film non trovato</div>;

  return (
    <div 
      className="min-vh-100 text-white"
      style={{
        background: `linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.8)), url(${film.poster})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        paddingTop: '80px'
      }}
    >
      <div className="container">
        <div className="row">
          {/* Poster */}
          <div className="col-md-4">
            <img 
              src={film.poster} 
              alt={film.title}
              className="img-fluid rounded shadow"
              style={{ width: '100%', maxWidth: '400px' }}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/400x600/333/fff?text=No+Image';
              }}
            />
          </div>
          
          {/* Dettagli */}
          <div className="col-md-8">
            <h1 className="display-4 fw-bold mb-3">{film.title}</h1>
            
            <div className="d-flex gap-3 mb-4">
              <span className="badge bg-danger fs-6">{film.year}</span>
              <span className="badge bg-warning fs-6">⭐ {film.rating}/10</span>
              <span className="badge bg-info fs-6">{film.duration} min</span>
            </div>

            <p className="lead mb-4">{film.plot}</p>

            <div className="mb-4">
              <h5>Regista</h5>
              <p className="fs-5">{film.director}</p>
            </div>

            {/* Generi cliccabili */}
            {film.genres && film.genres.length > 0 && (
              <div className="mb-4">
                <h5>Generi</h5>
                <div className="d-flex flex-wrap gap-2">
                  {film.genres.map((genre) => (
                    <span
                      key={genre.id}
                      className="badge bg-secondary fs-6"
                      style={{ cursor: 'pointer' }}
                      onClick={() => navigate(`/genre/${genre.id}`)}
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Attori cliccabili */}
            {film.actors && film.actors.length > 0 && (
              <div className="mb-4">
                <h5>Cast</h5>
                <div className="d-flex flex-wrap gap-3">
                  {film.actors.map((actor) => (
                    <div
                      key={actor.id}
                      className="text-center"
                      style={{ cursor: 'pointer' }}
                      onClick={() => navigate(`/actor/${actor.id}`)}
                    >
                      <img 
                        src={actor.photo} 
                        alt={actor.name}
                        className="rounded-circle mb-2"
                        style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/80x80/333/fff?text=No+Image';
                        }}
                      />
                      <div className="small">{actor.name}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
