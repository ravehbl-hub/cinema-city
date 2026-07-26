// הקומפוננטה הראשית - מגדירה את מבנה האתר, הנתיבים וניהול המשתמש המחובר
import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import MovieDetails from "./pages/MovieDetails.jsx";
import Booking from "./pages/Booking.jsx";
import MyOrders from "./pages/MyOrders.jsx";
import Login from "./pages/Login.jsx";
import NotFound from "./pages/NotFound.jsx";

function App() {
  // useState - המשתמש המחובר כרגע (null = אף אחד לא מחובר)
  const [currentUser, setCurrentUser] = useState(null);

  // useEffect - בעליית האתר בודקים אם משתמש כבר מחובר מביקור קודם
  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("currentUser"));
    if (savedUser) {
      setCurrentUser(savedUser);
    }
  }, []);

  // התחברות - עדכון ה-State ושמירה בזיכרון המקומי
  function handleLogin(user) {
    setCurrentUser(user);
    localStorage.setItem("currentUser", JSON.stringify(user));
  }

  // התנתקות - איפוס ה-State ומחיקה מהזיכרון המקומי
  function handleLogout() {
    setCurrentUser(null);
    localStorage.removeItem("currentUser");
  }

  return (
    <div className="app">
      {/* סרגל ניווט עליון - מקבל את המשתמש המחובר ופונקציית התנתקות */}
      <Navbar user={currentUser} onLogout={handleLogout} />

      {/* אזור התוכן - משתנה לפי הנתיב הנוכחי */}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/booking/:id" element={<Booking user={currentUser} />} />
          <Route path="/orders" element={<MyOrders user={currentUser} />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          {/* נתיב "כללי" - נתפס כאשר הכתובת לא קיימת */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* כותרת תחתונה שמופיעה בכל הדפים */}
      <Footer />
    </div>
  );
}

export default App;
