import MovieList from '../components/MovieList';
import { MovieForm } from '../components/MovieForm';
import type { Movie } from '../types/Movie';

interface Props {
  movies: Movie[];
  onAddMovie: (movie: Movie) => void;
  onDeleteMovie: (id: number) => void;
  onToggleWatched: (id: number) => void;
  onClearMovies: () => void;
  onResetMovies: () => void;
}

export function Home({
  movies,
  onAddMovie,
  onDeleteMovie,
  onToggleWatched,
  onClearMovies,
  onResetMovies,
}: Props) {
  return (
    <main>
      <h1>Каталог фильмов</h1>

      <div className="toolbar">
        <button onClick={onClearMovies}>Очистить список</button>
        <button onClick={onResetMovies}>Сбросить к начальным фильмам</button>
      </div>

      <div className="counter">Всего фильмов: {movies.length}</div>

      <MovieForm onAdd={onAddMovie} />

      {movies.length > 0 ? (
        <MovieList
          movies={movies}
          onDelete={onDeleteMovie}
          onToggleWatched={onToggleWatched}
        />
      ) : (
        <div className="empty-message">Список пуст!</div>
      )}
    </main>
  );
}
