import React, { useState, useEffect } from 'react';
import LoadingSpinner from '../components/LoadingSpinner';
import ActorCard from '../components/ActorCard';   // 👈 nuovo import
import { filmAPI } from '../services/api';

const ActorsPage = () => {
  const [actors, setActors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchActors = async () => {
      try {
        setLoading(true);
        const response = await filmAPI.getActors();
        setActors(response.data);
      } catch (error) {
        setError('Errore nel caricamento degli attori');
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchActors();
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="container mt-5 text-center text-white">{error}</div>;

  return (
    <div className="min-vh-100 bg-dark text-white" style={{ paddingTop: '80px' }}>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <h1 className="display-4 mb-4">Tutti gli Attori</h1>
            <p className="lead mb-4">Scopri il cast completo della nostra collezione</p>

            {/* Griglia Attori */}
            <div className="row g-3">
              {actors.map((actor) => (
                <div key={actor.id} className="actor-page col-xl-2 col-lg-3 col-md-4 col-sm-6">
                  <ActorCard actor={actor} />
                </div>
              ))}
            </div>

            {actors.length === 0 && (
              <div className="text-center py-5">
                <i className="fas fa-user fa-3x text-muted mb-3"></i>
                <h4>Nessun attore trovato</h4>
                <p className="text-muted">Il database è vuoto</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActorsPage;
