// קומפוננטת כרטיס סרט - מציגה סרט בודד ברשימת הסרטים בדף הבית
// מקבלת את פרטי הסרט דרך Props
import { Link } from "react-router-dom";
import RatingBadge from "./RatingBadge.jsx";

function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      {/* עטיפת הפוסטר - מציגה גם תגית "חדש" אם הסרט חדש */}
      <div className="movie-card-poster">
        {movie.isNew && <span className="new-badge">חדש!</span>}
        <img src={movie.poster} alt={"פוסטר של הסרט " + movie.title} />
      </div>

      <div className="movie-card-body">
        <h3>{movie.title}</h3>
        <p className="movie-card-info">
          {movie.genre} | {movie.duration} דק' | {movie.year}
        </p>
        <RatingBadge rating={movie.rating} />

        <div className="movie-card-actions">
          {/* ניווט לדף פרטי הסרט או ישירות להזמנה */}
          <Link to={"/movie/" + movie.id} className="btn btn-secondary">
            פרטים
          </Link>
          <Link to={"/booking/" + movie.id} className="btn btn-primary">
            הזמן כרטיסים
          </Link>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
