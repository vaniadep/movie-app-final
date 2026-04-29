import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import './App.css';
import { movies as initialMovies } from './data/movies';
import { Home } from './pages/Home';
import { MovieDetails } from './pages/MovieDetails';
import type { Movie } from './types/Movie';

function App() {
  const [movieList, setMovieList] = useState<Movie[]>(() => {
    const savedMovies = localStorage.getItem('movies');

    if (savedMovies) {
      try {
        return JSON.parse(savedMovies) as Movie[];
      } catch (error) {
        console.error('Error parsing saved movies:', error);
      }
    }

    return initialMovies;
  });

  useEffect(() => {
    localStorage.setItem('movies', JSON.stringify(movieList));
  }, [movieList]);

  function addMovie(movie: Movie) {
    setMovieList((prevMovies) => [...prevMovies, movie]);
  }

  function deleteMovie(id: number) {
    setMovieList((prevMovies) => prevMovies.filter((movie) => movie.id !== id));
  }

  function toggleWatched(id: number) {
    setMovieList((prevMovies) =>
      prevMovies.map((movie) =>
        movie.id === id ? { ...movie, watched: !movie.watched } : movie,
      ),
    );
  }

  function clearMovies() {
    setMovieList([]);
  }

  function resetMovies() {
    localStorage.removeItem('movies');
    setMovieList(initialMovies);
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Home
            movies={movieList}
            onAddMovie={addMovie}
            onDeleteMovie={deleteMovie}
            onToggleWatched={toggleWatched}
            onClearMovies={clearMovies}
            onResetMovies={resetMovies}
          />
        }
      />
      <Route path="/movie/:id" element={<MovieDetails movies={movieList} />} />
    </Routes>
  );
}

export default App;
