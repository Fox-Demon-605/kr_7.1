import type { Movie } from "../types/Movie";
import { Link } from "react-router-dom";

interface Props {
  movie: Movie;
  onDelete: (id: number) => void;
  onToggleWatched: (id: number) => void;
}

export function MovieCard({ movie, onDelete, onToggleWatched }: Props) {

  return (
    <div className="movie-card">
      <div className="card-header">
        <div className="checkbox-wrapper">
          <input
            type="checkbox"
            checked={movie.watched}
            onChange={() => onToggleWatched(movie.id)}
          />
        </div>

        
        <Link to={`/movie/${movie.id}`} className="movie-title-link">
           <h3 className="movie-title">{movie.title}</h3>
        </Link>
      </div>

      <p className="movie-year">{movie.year}</p>
      <p className="movie-description">{movie.description}</p>

      <button 
        className="delete-btn"
        onClick={() => {
          if (window.confirm(`Удалить фильм "${movie.title}"?`)) {
            onDelete(movie.id);
          }
        }}
      >
        Удалить
      </button>
    </div>
  );
}

export default MovieCard;