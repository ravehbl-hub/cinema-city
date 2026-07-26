// קומפוננטת טעינה - מוצגת בזמן שהנתונים "נטענים מהשרת"
function Loader({ text }) {
  return (
    <div className="loader">
      <div className="loader-spinner"></div>
      {/* אם לא התקבל טקסט דרך Props - מציגים הודעת ברירת מחדל */}
      <p>{text || "טוען..."}</p>
    </div>
  );
}

export default Loader;
