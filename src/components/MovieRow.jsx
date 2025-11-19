import React from "react";
import MovieCard from "./MovieCard";

const MovieRow = ({ title, movies = [], onMovieClick, onSeeAll }) => {
  return (
    <div className="container my-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="text-white">{title}</h2>
        {onSeeAll && (
          <button className="btn btn-outline-light btn-sm" onClick={onSeeAll}>
            Vedi tutti
          </button>
        )}
      </div>

      <div className="row g-5">
  {movies.map((movie) => (
    <div key={movie.id} className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
      <MovieCard item={movie} type="film" onClick={() => onMovieClick(movie.id)} />
    </div>
  ))}

        {movies.length === 0 && (
          <div className="text-center text-muted py-5 w-100">
            Nessun film disponibile
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieRow;
