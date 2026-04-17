import type { Movie } from '../types/Movie';
import MovieList from '../components/MovieList';
import { MovieForm } from '../components/MovieForm';

interface Props {
  movies: Movie[];
  onAdd: (movie: Movie) => void;
  onDelete: (id: number) => void;
  onToggleWatched: (id: number) => void;
  onReset: () => void;
  onClear: () => void;
}

export function Home({ 
  movies, 
  onAdd, 
  onDelete, 
  onToggleWatched, 
  onReset, 
  onClear 
}: Props) {

  return (
    <>
      <h1>Каталог фильмов</h1>

      <div className="controls">
        <button className="secondary" onClick={onClear}>
          Кнопка очистки
        </button>
        <button onClick={onReset}>
          Сбросить к начальным
        </button>
      </div>

      <div className="counter">Всего фильмов: {movies.length}</div>

      <MovieForm onAdd={onAdd} />
      
      <MovieList
        movies={movies}
        onDelete={onDelete}
        onToggleWatched={onToggleWatched}
      />

      {movies.length === 0 && <div>Список пуст!</div>}
    </>
  );
}