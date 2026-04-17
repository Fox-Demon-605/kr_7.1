import { Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';
import './App.css'
import { Home } from './pages/Home';
import { MovieDetails } from './pages/MovieDetails';
import { movies } from "./data/movies";
import type { Movie } from './types/Movie';
import { movies as initialMovies } from './data/movies';
import MovieCard from "./components/MovieCard";
import MovieList from "./components/MovieList";
import {MovieForm} from "./components/MovieForm";

const STORAGE_KEY = 'movies';

function App() {
  const [movies, setMovies] = useState<Movie[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialMovies;
  });

  // Сохраняем изменения в localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
  }, [movies]);

  // Функции для управления фильмами
  const addMovie = (newMovie: Movie) => {
    setMovies(prev => [...prev, newMovie]);
  };

  const deleteMovie = (id: number) => {
    setMovies(prev => prev.filter(movie => movie.id !== id));
  };

  const toggleWatched = (id: number) => {
    setMovies(prev =>
      prev.map(movie =>
        movie.id === id ? { ...movie, watched: !movie.watched } : movie
      )
    );
  };

  const handleReset = () => {
    localStorage.removeItem(STORAGE_KEY);
    setMovies(initialMovies);
  };

  const clearAll = () => {
    setMovies([]);
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Home
            movies={movies}
            onAdd={addMovie}
            onDelete={deleteMovie}
            onToggleWatched={toggleWatched}
            onReset={handleReset}
            onClear={clearAll}
          />
        }
      />
      <Route
        path="/movie/:id"
        element={<MovieDetails movies={movies} />}
      />
    </Routes>
  );
}

export default App;