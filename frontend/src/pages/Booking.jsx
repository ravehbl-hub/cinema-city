// דף הזמנת כרטיסים - בחירת שעת הקרנה, מושבים ומילוי פרטי הלקוח
import { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { movies, showtimes } from "../data/movies.js";
import SeatMap from "../components/SeatMap.jsx";
import BookingForm from "../components/BookingForm.jsx";

// פונקציית עזר - מחזירה רשימת מושבים "תפוסים" באופן קבוע לפי מזהה הסרט והשעה
// (סימולציה של מושבים שהוזמנו כבר על ידי לקוחות אחרים)
function getOccupiedSeats(movieId, showtime) {
  const occupied = [];
  // משתמשים במזהה הסרט ובשעה כדי לקבל תוצאה שונה אך קבועה לכל הקרנה
  const seed = movieId * 7 + showtime.length * 3;
  for (let i = 0; i < 10; i++) {
    const row = ((seed + i * 5) % 6) + 1;
    const seat = ((seed * 2 + i * 3) % 8) + 1;
    const seatId = row + "-" + seat;
    if (!occupied.includes(seatId)) {
      occupied.push(seatId);
    }
  }
  return occupied;
}

function Booking({ user }) {
  // שליפת מזהה הסרט מהכתובת ומציאת הסרט המתאים
  const { id } = useParams();
  const movie = movies.find((currentMovie) => currentMovie.id === Number(id));

  // useState - שעת ההקרנה, המושבים שנבחרו והאם ההזמנה הושלמה
  const [selectedShowtime, setSelectedShowtime] = useState(showtimes[0]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [completedOrder, setCompletedOrder] = useState(null);

  // useRef - הפניה לאזור הטופס כדי לגלול אליו אחרי בחירת מושבים
  const formSectionRef = useRef(null);

  // useEffect - עדכון כותרת הדפדפן וגלילה לראש הדף בכניסה
  useEffect(() => {
    document.title = "הזמנת כרטיסים - סינמה סיטי";
    window.scrollTo(0, 0);
  }, []);

  // אם המזהה בכתובת לא תקין - מציגים הודעה
  if (!movie) {
    return (
      <div className="not-found">
        <h2>😕 הסרט לא נמצא</h2>
        <Link to="/" className="btn btn-primary">חזרה לדף הבית</Link>
      </div>
    );
  }

  // הזמנת כרטיסים מותרת רק למנויים - אם אף אחד לא מחובר מציגים הפניה לכניסה
  if (!user) {
    return (
      <div className="not-found">
        <h2>🔒 הזמנת כרטיסים למנויים בלבד</h2>
        <p>כדי להזמין כרטיסים יש להתחבר או להירשם לאתר</p>
        <div className="confirmation-actions">
          <Link to="/login" className="btn btn-primary">כניסת מנויים</Link>
        </div>
      </div>
    );
  }

  // המושבים התפוסים של ההקרנה הנוכחית
  const occupiedSeats = getOccupiedSeats(movie.id, selectedShowtime);

  // החלפת שעת הקרנה - מאפסת גם את המושבים שנבחרו
  function handleShowtimeChange(showtime) {
    setSelectedShowtime(showtime);
    setSelectedSeats([]);
  }

  // לחיצה על מושב - הוספה או הסרה מהרשימה של המושבים הנבחרים
  function handleSeatClick(seatId) {
    if (selectedSeats.includes(seatId)) {
      // המושב כבר נבחר - מסירים אותו
      setSelectedSeats(selectedSeats.filter((seat) => seat !== seatId));
    } else {
      // מגבילים ל-8 מושבים לכל היותר בהזמנה אחת
      if (selectedSeats.length < 8) {
        setSelectedSeats([...selectedSeats, seatId]);
      }
    }
  }

  // מעבר לטופס - גלילה חלקה אל אזור הטופס בעזרת useRef
  function scrollToForm() {
    formSectionRef.current.scrollIntoView({ behavior: "smooth" });
  }

  // שליחת הטופס - יצירת ההזמנה ושמירתה ב-localStorage
  function handleFormSubmit(customerDetails) {
    const newOrder = {
      id: Date.now(),
      username: user.username,
      movieTitle: movie.title,
      poster: movie.poster,
      showtime: selectedShowtime,
      seats: selectedSeats,
      customerName: customerDetails.fullName,
      totalPrice: selectedSeats.length * movie.price,
    };

    // קריאת ההזמנות הקיימות מהזיכרון המקומי והוספת ההזמנה החדשה
    const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    savedOrders.push(newOrder);
    localStorage.setItem("orders", JSON.stringify(savedOrders));

    // מעבר למסך אישור ההזמנה
    setCompletedOrder(newOrder);
    window.scrollTo(0, 0);
  }

  // אם ההזמנה הושלמה - מציגים מסך אישור במקום טופס ההזמנה
  if (completedOrder) {
    return (
      <div className="confirmation">
        <div className="confirmation-box">
          <h1>🎉 ההזמנה בוצעה בהצלחה!</h1>
          <p>תודה {completedOrder.customerName}, הכרטיסים שלך מחכים לך בקופה.</p>
          <div className="confirmation-details">
            <p><strong>סרט:</strong> {completedOrder.movieTitle}</p>
            <p><strong>שעה:</strong> {completedOrder.showtime}</p>
            <p><strong>מושבים:</strong> {completedOrder.seats.join(", ")}</p>
            <p><strong>סה"כ לתשלום:</strong> {completedOrder.totalPrice} ₪</p>
          </div>
          <div className="confirmation-actions">
            <Link to="/orders" className="btn btn-primary">לצפייה בהזמנות שלי</Link>
            <Link to="/" className="btn btn-secondary">חזרה לדף הבית</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-page">
      <h1>🎟 הזמנת כרטיסים - {movie.title}</h1>

      {/* בחירת שעת הקרנה */}
      <section className="booking-section">
        <h3>בחרו שעת הקרנה:</h3>
        <div className="showtime-buttons">
          {showtimes.map((showtime) => (
            <button
              key={showtime}
              className={selectedShowtime === showtime ? "showtime-btn active" : "showtime-btn"}
              onClick={() => handleShowtimeChange(showtime)}
            >
              {showtime}
            </button>
          ))}
        </div>
      </section>

      {/* בחירת מושבים */}
      <section className="booking-section">
        <h3>בחרו מושבים (עד 8):</h3>
        <SeatMap
          occupiedSeats={occupiedSeats}
          selectedSeats={selectedSeats}
          onSeatClick={handleSeatClick}
        />
      </section>

      {/* סיכום ביניים של ההזמנה */}
      <section className="booking-summary">
        <p>
          מושבים שנבחרו: <strong>{selectedSeats.length > 0 ? selectedSeats.join(", ") : "טרם נבחרו"}</strong>
        </p>
        <p>
          סה"כ לתשלום: <strong>{selectedSeats.length * movie.price} ₪</strong>
        </p>
        {selectedSeats.length > 0 && (
          <button className="btn btn-primary" onClick={scrollToForm}>
            המשך למילוי פרטים ↓
          </button>
        )}
      </section>

      {/* טופס פרטי הלקוח - מוצג רק אחרי שנבחר לפחות מושב אחד */}
      <section ref={formSectionRef}>
        {selectedSeats.length > 0 && <BookingForm onSubmit={handleFormSubmit} />}
      </section>
    </div>
  );
}

export default Booking;
