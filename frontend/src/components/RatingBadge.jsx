// קומפוננטה קטנה שמציגה את דירוג הסרט עם כוכבים
// מקבלת דרך Props את הדירוג (מספר בין 0 ל-10)
function RatingBadge({ rating }) {
  // ממירים את הדירוג (מתוך 10) למספר כוכבים מלאים (מתוך 5)
  const fullStars = Math.round(rating / 2);

  // בונים מחרוזת של כוכבים מלאים וריקים
  const stars = "★".repeat(fullStars) + "☆".repeat(5 - fullStars);

  return (
    <div className="rating-badge">
      <span className="stars">{stars}</span>
      <span className="rating-number">{rating}/10</span>
    </div>
  );
}

export default RatingBadge;
