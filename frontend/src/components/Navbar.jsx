// קומפוננטת סרגל הניווט - קישורים לדפי האתר ואזור המשתמש המחובר
// מקבלת דרך Props את המשתמש המחובר ופונקציית התנתקות
import { NavLink, Link, useNavigate } from "react-router-dom";

function Navbar({ user, onLogout }) {
  const navigate = useNavigate();

  // התנתקות - מנתקים את המשתמש וחוזרים לדף הבית
  function handleLogoutClick() {
    onLogout();
    navigate("/");
  }

  return (
    <header className="navbar">
      {/* לוגו האתר - לחיצה עליו מחזירה לדף הבית */}
      <Link to="/" className="navbar-logo">
        🎬 סינמה סיטי
      </Link>

      {/* NavLink מוסיף אוטומטית class בשם active לקישור של הדף הנוכחי */}
      <nav className="navbar-links">
        <NavLink to="/" className="nav-link">
          בית
        </NavLink>
        <NavLink to="/orders" className="nav-link">
          ההזמנות שלי
        </NavLink>

        {user ? (
          // משתמש מחובר - מציגים את שמו וכפתור התנתקות
          <div className="navbar-user">
            <span className="user-greeting">{user.username}</span>
            <button className="btn btn-secondary btn-small" onClick={handleLogoutClick}>
              התנתקות
            </button>
          </div>
        ) : (
          // אף אחד לא מחובר - מציגים קישור לכניסת מנויים
          <NavLink to="/login" className="nav-link login-link">
            כניסת מנויים
          </NavLink>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
