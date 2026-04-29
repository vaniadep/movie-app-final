import { Link, useParams } from 'react-router-dom';
import type { Movie } from '../types/Movie';

interface Props {
  movies: Movie[];
}

export function MovieDetails({ movies }: Props) {
  const { id } = useParams();
  const movie = movies.find((movieItem) => movieItem.id === Number(id));

  if (!movie) {
    return (
      <main className="movie-details">
        <h1>Фильм не найден</h1>
        <p>Возможно, фильм был удалён или указан неверный адрес.</p>
        <Link className="back-link" to="/">
          ← Вернуться на главную
        </Link>
      </main>
    );
  }

  return (
    <main className="movie-details">
      <h1>{movie.title}</h1>
      <p>
        <strong>Год:</strong> {movie.year}
      </p>
      <p>
        <strong>Описание:</strong> {movie.description}
      </p>
      <p>
        <strong>Статус:</strong> {movie.watched ? 'Просмотрено' : 'Не просмотрено'}
      </p>

      <Link className="back-link" to="/">
        ← Вернуться на главную
      </Link>
    </main>
  );
}
