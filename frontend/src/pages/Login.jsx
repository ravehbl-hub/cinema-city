// דף כניסה למנויים - התחברות עם חשבון Google בלבד
import { useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// מזהה הלקוח של גוגל - נטען מקובץ .env (משתנה סביבה של Vite)
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

function Login({ onLogin }) {
  // useRef - הפניה לאזור שבו גוגל מציירת את כפתור ההתחברות שלה
  const googleButtonRef = useRef(null);
  const navigate = useNavigate();

  // useEffect - עדכון כותרת הדפדפן ואתחול כפתור ההתחברות של גוגל
  useEffect(() => {
    document.title = "כניסת מנויים - סינמה סיטי";

    // אם לא הוגדר Client ID בקובץ .env - לא מפעילים את גוגל
    if (!GOOGLE_CLIENT_ID || GOOGLE_CLIENT_ID.startsWith("YOUR_CLIENT_ID")) {
      return;
    }

    // הספרייה של גוגל נטענת מהאינטרנט - בודקים כל רבע שנייה אם היא מוכנה
    const checkGoogleReady = setInterval(() => {
      if (window.google && googleButtonRef.current) {
        clearInterval(checkGoogleReady);

        // אתחול שירות ההזדהות עם מזהה הלקוח שלנו
        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: handleGoogleResponse,
        });

        // גוגל מציירת את כפתור ההתחברות שלה בתוך האזור ששמרנו ב-useRef
        window.google.accounts.id.renderButton(googleButtonRef.current, {
          theme: "filled_blue",
          size: "large",
          shape: "pill",
          locale: "he",
          width: 320,
        });
      }
    }, 250);

    // פונקציית ניקוי - עוצרת את הבדיקה אם יוצאים מהדף
    return () => clearInterval(checkGoogleReady);
  }, []);

  // הפונקציה שגוגל קוראת לה אחרי התחברות מוצלחת
  // גוגל מחזירה אסימון (JWT) שמכיל את פרטי המשתמש בקידוד Base64
  function handleGoogleResponse(response) {
    // החלק האמצעי של האסימון מכיל את פרטי המשתמש - מפענחים אותו
    const base64Payload = response.credential.split(".")[1];
    const decodedText = decodeURIComponent(
      atob(base64Payload)
        .split("")
        .map((char) => "%" + ("00" + char.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    const googleUser = JSON.parse(decodedText);

    // התחברות עם השם והאימייל שהתקבלו מגוגל
    onLogin({
      username: googleUser.name,
      email: googleUser.email,
      picture: googleUser.picture,
      isGoogle: true,
    });
    navigate("/");
  }

  // האם הוגדר Client ID אמיתי בקובץ .env
  const isGoogleConfigured =
    GOOGLE_CLIENT_ID && !GOOGLE_CLIENT_ID.startsWith("YOUR_CLIENT_ID");

  return (
    <div className="auth-page">
      <div className="booking-form auth-form">
        <h2>🎬 כניסת מנויים</h2>
        <p className="auth-subtitle">התחברו עם חשבון Google כדי להזמין כרטיסים</p>

        {isGoogleConfigured ? (
          // האזור שבו גוגל מציירת את כפתור ההתחברות האמיתי שלה
          <div ref={googleButtonRef} className="google-button-area"></div>
        ) : (
          // אם עדיין לא הוגדר Client ID - מציגים הסבר במקום הכפתור
          <p className="google-hint">
            ⚙ כדי להפעיל התחברות עם Google יש להזין Client ID בקובץ .env
          </p>
        )}
      </div>
    </div>
  );
}

export default Login;
