// קומפוננטת חיפוש וסינון - שדה חיפוש חופשי ובחירת ז'אנר
// מקבלת דרך Props את הערכים הנוכחיים ופונקציות לעדכון שלהם (State מנוהל בקומפוננטת האב)
import { useRef, useEffect } from "react";

function SearchBar({ searchText, onSearchChange, genre, onGenreChange, genres }) {
  // useRef - שמירת הפניה ישירה לשדה החיפוש כדי למקד אותו אוטומטית
  const searchInputRef = useRef(null);

  // useEffect - כאשר הקומפוננטה עולה לראשונה, שדה החיפוש מקבל פוקוס
  useEffect(() => {
    searchInputRef.current.focus();
  }, []);

  return (
    <div className="search-bar">
      <input
        ref={searchInputRef}
        type="text"
        placeholder="🔍 חיפוש סרט לפי שם..."
        value={searchText}
        onChange={(event) => onSearchChange(event.target.value)}
      />

      {/* בחירת ז'אנר לסינון הרשימה */}
      <select value={genre} onChange={(event) => onGenreChange(event.target.value)}>
        <option value="all">כל הז'אנרים</option>
        {genres.map((genreName) => (
          <option key={genreName} value={genreName}>
            {genreName}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SearchBar;
