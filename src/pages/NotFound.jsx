import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-vh-100 bg-dark text-white d-flex align-items-center">
      <div className="container text-center">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <h1 className="display-1 text-danger">404</h1>
            <h2 className="display-4 mb-4">Pagina Non Trovata</h2>
            <p className="lead mb-4">
              La pagina che stai cercando non esiste o è stata spostata.
            </p>
            <div className="d-flex justify-content-center gap-3">
              <Link to="/" className="btn btn-danger btn-lg">
                <i className="fas fa-home me-2"></i>Torna alla Home
              </Link>
              <Link to="/films" className="btn btn-outline-light btn-lg">
                <i className="fas fa-film me-2"></i>Esplora Film
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;