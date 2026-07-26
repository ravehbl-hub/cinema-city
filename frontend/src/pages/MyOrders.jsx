// דף "ההזמנות שלי" - מציג את ההזמנות של המשתמש המחובר בלבד
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import OrderCard from "../components/OrderCard.jsx";

function MyOrders({ user }) {
  // useState - רשימת ההזמנות של המשתמש
  const [orders, setOrders] = useState([]);

  // useEffect - טעינת ההזמנות מהזיכרון המקומי כשהדף עולה או כשהמשתמש משתנה
  useEffect(() => {
    document.title = "ההזמנות שלי - סינמה סיטי";
    const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];

    // מסננים רק את ההזמנות ששייכות למשתמש המחובר
    if (user) {
      setOrders(savedOrders.filter((order) => order.username === user.username));
    }
  }, [user]);

  // ביטול הזמנה - הסרה מה-State ומה-localStorage
  function handleCancelOrder(orderId) {
    // מעדכנים את הרשימה המוצגת על המסך
    setOrders(orders.filter((order) => order.id !== orderId));

    // מוחקים מהזיכרון המקומי (מתוך כלל ההזמנות של כל המשתמשים)
    const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    const updatedOrders = savedOrders.filter((order) => order.id !== orderId);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
  }

  // אם אף אחד לא מחובר - מפנים לדף הכניסה
  if (!user) {
    return (
      <div className="not-found">
        <h2>🔒 הדף זמין למנויים בלבד</h2>
        <p>כדי לצפות בהזמנות שלך יש להתחבר לאתר</p>
        <div className="confirmation-actions">
          <Link to="/login" className="btn btn-primary">כניסת מנויים</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <h1>🎫 ההזמנות של {user.username}</h1>

      {orders.length === 0 ? (
        // אם אין הזמנות - מציגים הודעה וקישור לדף הבית
        <div className="no-orders">
          <p>עדיין אין לך הזמנות...</p>
          <Link to="/" className="btn btn-primary">לצפייה בסרטים</Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} onCancel={handleCancelOrder} />
          ))}
        </div>
      )}
    </div>
  );
}

export default MyOrders;
