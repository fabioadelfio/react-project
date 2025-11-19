import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import LoadingSpinner from "../components/LoadingSpinner";
import { filmAPI } from "../services/api";

const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const query = searchParams.get("q") || "";
  const [searchTerm, setSearchTerm] = useState(query);
  const [films, setFilms] = useState([]);
  const [actors, setActors] = useState([]);
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Effetto: ricerca live con debounce
  useEffect(() => {
    if (searchTerm.trim().length > 2) {
      const delay = setTimeout(() => {
        performSearch(searchTerm);
        setSearchParams({ q: searchTerm });
      }, 500);

      return () => clearTimeout(delay);
    } else {
      setFilms([]);
      setActors([]);
      setGenres([]);
    }
  }, [searchTerm]);

  const performSearch = async (term) => {
    try {
      setLoading(true);
      setError(null);

      const response = await filmAPI.searchFilms(term);

      setFilms(response.data.films || []);
      setActors(response.data.actors || []);
      setGenres(response.data.genres || []);
    } catch (error) {
      console.error("Error:", error);
      setError("Errore nella ricerca");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100 bg-dark text-white" style={{ paddingTop: "80px" }}>
      <div className="container">
        <h1 className="display-4 mb-4">Cerca</h1>

        {/* Barra di ricerca live */}
        <div className="mb-4">
          <div className="input-group input-group-lg">
            <input
              type="text"
              className="form-control bg-secondary text-white border-0"
              placeholder="Cerca film, attori o generi..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <span className="input-group-text bg-danger text-white">
              <i className="fas fa-search"></i>
            </span>
          </div>
        </div>

        {/* Stato */}
        {loading && <LoadingSpinner />}
        {error && <div className="alert alert-warning">{error}</div>}

        {/* Nessun risultato */}
        {!loading &&
          searchTerm.length > 2 &&
          films.length === 0 &&
          actors.length === 0 &&
          genres.length === 0 && (
            <div className="text-center py-5">
              <i className="fas fa-search fa-3x text-muted mb-3"></i>
              <h4>Nessun risultato trovato</h4>
              <p className="text-muted">Prova con un termine di ricerca diverso</p>
            </div>
          )}

        {/* Film */}
        {films.length > 0 && (
          <>
            <h3 className="mb-3">Film</h3>
            <div className="row g-4 mb-5">
              {films.map((film) => (
                <div key={film.id} className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                  <MovieCard
                    item={film}
                    type="film"
                    onClick={() => navigate(`/film/${film.id}`)}
                  />
                </div>
              ))}
            </div>
          </>
        )}

        {/* Attori */}
        {actors.length > 0 && (
          <>
            <h3 className="mb-3">Attori</h3>
            <div className="row g-4 mb-5">
              {actors.map((actor) => (
                <div
                  key={actor.id}
                  className="col-xl-2 col-lg-3 col-md-4 col-sm-6"
                  style={{ cursor: "pointer" }}
                  onClick={() => navigate(`/actor/${actor.id}`)}
                >
                  <div className="card bg-secondary text-white h-100 text-center p-2 actor-card">
                    <img
                      src={actor.photo || "/placeholder-actor.png"}
                      alt={actor.name}
                      className="img-fluid rounded mb-2"
                    />
                    <h6>{actor.name}</h6>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Generi */}
        {genres.length > 0 && (
          <>
            <h3 className="mb-3">Generi</h3>
            <div className="row g-4 mb-5">
              {genres.map((genre) => (
                <div
                  key={genre.id}
                  className="col-xl-3 col-lg-4 col-md-6 col-sm-6"
                  style={{ cursor: "pointer" }}
                  onClick={() => navigate(`/genre/${genre.id}`)}
                >
                  <div className="card bg-secondary text-white h-100 text-center p-3 genre-card">
                    <h6>{genre.name}</h6>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Messaggio iniziale */}
        {searchTerm.length <= 2 && (
          <div className="text-center py-5">
            <i className="fas fa-film fa-3x text-muted mb-3"></i>
            <h4>Inizia a cercare</h4>
            <p className="text-muted">Inserisci almeno 3 caratteri per iniziare la ricerca</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
