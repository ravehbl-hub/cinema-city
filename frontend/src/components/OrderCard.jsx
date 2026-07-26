// קומפוננטת כרטיס הזמנה - מציגה הזמנה בודדת בדף "ההזמנות שלי"
// מקבלת דרך Props את פרטי ההזמנה ופונקציה לביטול ההזמנה
function OrderCard({ order, onCancel }) {
  return (
    <div className="order-card">
      <img src={order.poster} alt={"פוסטר של " + order.movieTitle} />

      <div className="order-card-details">
        <h3>{order.movieTitle}</h3>
        <p>🕐 שעת הקרנה: {order.showtime}</p>
        <p>💺 מושבים: {order.seats.join(", ")}</p>
        <p>👤 שם המזמין: {order.customerName}</p>
        <p className="order-total">💰 סה"כ: {order.totalPrice} ₪</p>
      </div>

      {/* כפתור לביטול ההזמנה - הפונקציה עצמה נמצאת בקומפוננטת האב */}
      <button className="btn btn-danger" onClick={() => onCancel(order.id)}>
        ביטול הזמנה
      </button>
    </div>
  );
}

export default OrderCard;
