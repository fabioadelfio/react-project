import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import { filmAPI } from '../services/api';

const GenresPage = () => {
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        setLoading(true);
        const response = await filmAPI.getGenres();
        setGenres(response.data);
      } catch (error) {
        setError('Errore nel caricamento dei generi');
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchGenres();
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="container mt-5 text-center text-white">{error}</div>;

  return (
    <div className="min-vh-100 bg-dark text-white" style={{ paddingTop: '80px' }}>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <h1 className="display-4 mb-4">Generi Cinematografici</h1>
            <p className="lead mb-4">Esplora film per genere</p>

            {/* Griglia Generi */}
            <div className="row">
              {genres.map((genre) => (
                <div key={genre.id} className="col-xl-3 col-lg-4 col-md-6 mb-4">
                  <Link 
                    to={`/genre/${genre.id}`} 
                    className="text-decoration-none"
                  >
                    <div className="card bg-secondary text-white h-100 genre-card">
                      <div className="card-body text-center">
                        <i className="fas fa-tag fa-3x mb-3"></i>
                        <h3 className="card-title">{genre.name}</h3>
                        <p className="card-text">
                          {genre.films_count || genre.films?.length || 0} film
                        </p>
                        {genre.description && (
                          <p className="card-text small">
                            {genre.description.substring(0, 100)}...
                          </p>
                        )}
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>

            {genres.length === 0 && (
              <div className="text-center py-5">
                <i className="fas fa-tags fa-3x text-muted mb-3"></i>
                <h4>Nessun genere trovato</h4>
                <p className="text-muted">Il database è vuoto</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GenresPage;