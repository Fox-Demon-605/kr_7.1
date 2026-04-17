import { useParams, Link } from 'react-router-dom';
import type { Movie } from '../types/Movie';

interface Props {
  movies: Movie[];
}

export function MovieDetails({ movies }: Props) {
  const { id } = useParams<{ id: string }>();
  const movie = movies.find(m => m.id === Number(id));

  if (!movie) {
    return <p>Фильм не найден</p>;
  }

  return (
    <div style={{ padding: '40px 20px', maxWidth: '800px', margin: '0 auto' }}>
      <Link to="/" style={{ marginBottom: '20px', display: 'inline-block' }}>
        ← Вернуться к списку
      </Link>

      <h2>{movie.title}</h2>
      <p><strong>Год:</strong> {movie.year}</p>
      <p><strong>Описание:</strong> {movie.description}</p>
      
      <p>
        <strong>Статус:</strong> 
        {movie.watched ? ' ✅ Просмотрен' : ' ⏳ Не просмотрен'}
      </p>
    </div>
  );
}