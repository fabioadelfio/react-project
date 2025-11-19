import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import MovieCard from '../components/MovieCard';
import { filmAPI } from '../services/api';

const ActorDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [actor, setActor] = useState(null);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchActor = async () => {
      try {
        setLoading(true);
        const response = await filmAPI.getActor(id); 
        
        setActor(response.data);
        setMovies(response.data.films || []);
      } catch (err) {
        console.error(err);
        setError('Errore nel caricamento dell\'attore');
      } finally {
        setLoading(false);
      }
    };

    fetchActor();
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="container mt-5 text-center text-white">{error}</div>;
  if (!actor) return <div className="container mt-5 text-center text-white">Attore non trovato</div>;

  return (
    <div className="min-vh-100 bg-dark text-white" style={{ paddingTop: '80px' }}>
      <div className="container">
        {/* Bottone torna indietro */}
        <button className="btn btn-secondary mb-4" onClick={() => navigate(-1)}>
          ← Torna indietro
        </button>

        <div className="row mb-5">
          {/* Foto attore */}
          <div className="col-md-4 text-center">
            <img
              src={actor.photo || '/placeholder-actor.png'}
              alt={actor.name}
              className="img-fluid rounded mb-3"
            />
          </div>

          {/* Info attore */}
          <div className="col-md-8">
            <h1 className="display-4">{actor.name}</h1>
            {actor.nationality && <p><strong>Nazionalità:</strong> {actor.nationality}</p>}
            {actor.birth_date && <p><strong>Data di nascita:</strong> {new Date(actor.birth_date).toLocaleDateString()}</p>}
            {actor.biography && <p className="lead">{actor.biography}</p>}
          </div>
        </div>

        {/* Film dell'attore */}
        <h3 className="mb-4">Film in cui ha recitato</h3>
        {actor.films && actor.films.length > 0 ? (
          <div className="row g-4">
            {actor.films.map((movie) => (
              <div key={movie.id} className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                <MovieCard
                  item={movie}
                  type="film"
                  onClick={() => navigate(`/film/${movie.id}`)}
                />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted">Non ci sono film associati a questo attore</p>
        )}
      </div>
    </div>
  );
};

export default ActorDetail;

