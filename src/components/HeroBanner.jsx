import React from 'react';
import { Link } from 'react-router-dom';

const HeroBanner = ({ featuredFilm, onMoreInfo }) => {
  if (!featuredFilm) return null;

  return (
    <div 
      className="hero-banner d-flex align-items-center justify-content-center text-center text-white"
      style={{
        background: `linear-gradient(to right, rgba(0,0,0,0.7) 0%, transparent 100%), url(${featuredFilm.poster})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="container position-relative">
        <div className="hero-content col-lg-6">
          <h1 className="display-3 fw-bold">{featuredFilm.title}</h1>
          <p className="lead">
            {featuredFilm.plot?.substring(0, 150)}...
          </p>
          <div className="d-flex gap-3 mt-3">
            <button
              className="btn btn-danger btn-lg"
              onClick={() => onMoreInfo(featuredFilm.id)}
            >
              Altre info
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;