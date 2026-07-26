// דף 404 - מוצג כאשר המשתמש מגיע לכתובת שלא קיימת באתר
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <h2>🎬 אופס! הדף שחיפשת לא נמצא</h2>
      <p>נראה שהגעת לאולם הלא נכון...</p>
      <Link to="/" className="btn btn-primary">חזרה לדף הבית</Link>
    </div>
  );
}

export default NotFound;
