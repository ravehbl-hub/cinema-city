// דף פרטי סרט - מציג מידע מורחב על סרט בודד לפי ה-id שבכתובת
import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { movies } from "../data/movies.js";
import RatingBadge from "../components/RatingBadge.jsx";

function MovieDetails() {
  // useParams - שליפת מזהה הסרט מתוך כתובת ה-URL (לדוגמה: /movie/3)
  const { id } = useParams();
  const navigate = useNavigate();

  // חיפוש הסרט המתאים ברשימה לפי המזהה
  const movie = movies.find((currentMovie) => currentMovie.id === Number(id));

  // useEffect - עדכון כותרת הדפדפן לשם הסרט וגלילה לראש הדף
  useEffect(() => {
    if (movie) {
      document.title = movie.title + " - סינמה סיטי";
    }
    window.scrollTo(0, 0);
  }, [movie]);

  // אם לא נמצא סרט עם המזהה הזה - מציגים הודעה מתאימה
  if (!movie) {
    return (
      <div className="not-found">
        <h2>😕 הסרט לא נמצא</h2>
        <Link to="/" className="btn btn-primary">חזרה לדף הבית</Link>
      </div>
    );
  }

  return (
    <div className="movie-details">
      {/* כפתור חזרה לדף הקודם בעזרת React Router */}
      <button className="btn btn-secondary" onClick={() => navigate(-1)}>
        → חזרה
      </button>

      <div className="movie-details-content">
        <img src={movie.poster} alt={"פוסטר של הסרט " + movie.title} />

        <div className="movie-details-info">
          <h1>{movie.title}</h1>
          <h2 className="english-title">{movie.englishTitle}</h2>
          <RatingBadge rating={movie.rating} />

          {/* טבלת פרטים טכניים על הסרט */}
          <ul className="details-list">
            <li><strong>ז'אנר:</strong> {movie.genre}</li>
            <li><strong>שנה:</strong> {movie.year}</li>
            <li><strong>אורך:</strong> {movie.duration} דקות</li>
            <li><strong>בימוי:</strong> {movie.director}</li>
            <li><strong>שחקנים:</strong> {movie.actors}</li>
            <li><strong>מחיר כרטיס:</strong> {movie.price} ₪</li>
          </ul>

          <h3>תקציר</h3>
          <p className="description">{movie.description}</p>

          <Link to={"/booking/" + movie.id} className="btn btn-primary btn-big">
            🎟 להזמנת כרטיסים
          </Link>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
