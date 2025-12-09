import "../css/Favorites.css";
import { useMovieContext } from "../contexts/MovieContext";
import MovieCard from '../components/MovieCard';

function Favorites() {
  const { favorites } = useMovieContext();

  if (favorites) {
    return (
      <div className="favorites">
        <h2>Your Favorite Movies</h2>
        <div className="movies-grid">
          {favorites.map((currMovie) => (
            <MovieCard movie={currMovie} key={currMovie.id} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="favorites-empty">
      <h2>No Favorite Movies Yet!</h2>
      <p>Add movie to your Favorite List!</p>
    </div>
  );
}

export default Favorites;
