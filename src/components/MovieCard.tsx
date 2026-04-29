import { Link } from 'react-router-dom';
import type { Movie } from '../types/Movie';

interface Props {
  movie: Movie;
  onDelete: (id: number) => void;
  onToggleWatched: (id: number) => void;
}

export function MovieCard({ movie, onDelete, onToggleWatched }: Props) {
  return (
    <article className="movie-card">
      <h3>
        <Link to={`/movie/${movie.id}`}>{movie.title}</Link>
      </h3>
      <p>Год: {movie.year}</p>
      <p>{movie.description}</p>

      <div className="actions">
        <label>
          <input
            type="checkbox"
            checked={movie.watched}
            onChange={() => onToggleWatched(movie.id)}
          />
          Просмотрено
        </label>

        <button
          onClick={() => {
            if (window.confirm(`Удалить фильм "${movie.title}"?`)) {
              onDelete(movie.id);
            }
          }}
        >
          Удалить
        </button>
      </div>
    </article>
  );
}

export default MovieCard;
