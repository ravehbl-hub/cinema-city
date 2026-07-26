// דף הבית - מציג את רשימת הסרטים עם אפשרות חיפוש וסינון
import { useState, useEffect } from "react";
import { movies } from "../data/movies.js";
import MovieCard from "../components/MovieCard.jsx";
import SearchBar from "../components/SearchBar.jsx";
import Loader from "../components/Loader.jsx";

function Home() {
  // useState - רשימת הסרטים, מצב טעינה, טקסט חיפוש וז'אנר נבחר
  const [movieList, setMovieList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchText, setSearchText] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("all");

  // useEffect - "טעינת" הסרטים כאשר הדף עולה לראשונה
  // (סימולציה של קריאה לשרת בעזרת setTimeout)
  useEffect(() => {
    const timer = setTimeout(() => {
      setMovieList(movies);
      setIsLoading(false);
    }, 800);

    // פונקציית ניקוי - מבטלת את הטיימר אם הקומפוננטה יורדת מהמסך
    return () => clearTimeout(timer);
  }, []);

  // useEffect - עדכון כותרת הדפדפן כשנכנסים לדף הבית
  useEffect(() => {
    document.title = "סינמה סיטי - סרטים עכשיו בקולנוע";
  }, []);

  // בניית רשימת הז'אנרים הקיימים (ללא כפילויות) עבור תיבת הסינון
  const genres = [...new Set(movies.map((movie) => movie.genre))];

  // סינון הרשימה לפי טקסט החיפוש והז'אנר שנבחר
  const filteredMovies = movieList.filter((movie) => {
    const matchesSearch =
      movie.title.includes(searchText) ||
      movie.englishTitle.toLowerCase().includes(searchText.toLowerCase());
    const matchesGenre = selectedGenre === "all" || movie.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  // בזמן הטעינה מציגים אנימציית טעינה במקום התוכן
  if (isLoading) {
    return <Loader text="טוען סרטים..." />;
  }

  return (
    <div className="home-page">
      {/* אזור הפתיחה של הדף */}
      <section className="hero">
        <h1>🎬 עכשיו בקולנוע</h1>
        <p>הסרטים החמים ביותר - הזמינו כרטיסים אונליין ובחרו את המושבים שלכם!</p>
      </section>

      {/* קומפוננטת החיפוש - ה-State מנוהל כאן ומועבר אליה דרך Props */}
      <SearchBar
        searchText={searchText}
        onSearchChange={setSearchText}
        genre={selectedGenre}
        onGenreChange={setSelectedGenre}
        genres={genres}
      />

      {/* רשת כרטיסי הסרטים */}
      {filteredMovies.length > 0 ? (
        <div className="movies-grid">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <p className="no-results">😕 לא נמצאו סרטים שמתאימים לחיפוש</p>
      )}
    </div>
  );
}

export default Home;
