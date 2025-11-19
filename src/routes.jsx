import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import MovieDetail from './pages/MovieDetail';
import GenreDetailPage from './pages/GenreDetailPage';
import ActorDetail from './pages/ActorDetail';
import SearchPage from './pages/SearchPage';
import FilmsPage from './pages/FilmsPage';
import ActorsPage from './pages/ActorsPage';
import GenresPage from './pages/GenresPage';
import NotFound from './pages/NotFound';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Home Page */}
      <Route path="/" element={<Home />} />
      
      {/* Pagine Principali */}
      <Route path="/films" element={<FilmsPage />} />
      <Route path="/actors" element={<ActorsPage />} />
      <Route path="/genres" element={<GenresPage />} />
      <Route path="/search" element={<SearchPage />} />
      
      {/* Pagine Dettaglio */}
      <Route path="/film/:id" element={<MovieDetail />} />
      <Route path="/actor/:id" element={<ActorDetail />} />
      <Route path="/genre/:id" element={<GenreDetailPage />} />
      
      {/* Pagina 404 - Not Found */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;