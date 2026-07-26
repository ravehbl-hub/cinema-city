// קומפוננטת טופס הזמנה - פרטי הלקוח לפני אישור ההזמנה
// מקבלת דרך Props פונקציה שנקראת כאשר הטופס נשלח בהצלחה
import { useState, useRef, useEffect } from "react";

function BookingForm({ onSubmit }) {
  // useState - שמירת ערכי שדות הטופס והודעת השגיאה
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // useRef - הפניה לשדה השם כדי למקד אותו כשהטופס מופיע או כשיש שגיאה
  const nameInputRef = useRef(null);

  // useEffect - מיקוד אוטומטי על שדה השם כאשר הטופס עולה למסך
  useEffect(() => {
    nameInputRef.current.focus();
  }, []);

  // בדיקת תקינות ושליחת הטופס
  function handleSubmit(event) {
    // מניעת רענון הדף (התנהגות ברירת המחדל של טופס)
    event.preventDefault();

    // בדיקה שהשם מכיל לפחות 2 תווים
    if (fullName.trim().length < 2) {
      setErrorMessage("נא להזין שם מלא (לפחות 2 תווים)");
      nameInputRef.current.focus();
      return;
    }

    // בדיקה בסיסית שהאימייל תקין
    if (!email.includes("@") || !email.includes(".")) {
      setErrorMessage("נא להזין כתובת אימייל תקינה");
      return;
    }

    // בדיקה שהטלפון מכיל 9-10 ספרות
    if (phone.length < 9 || phone.length > 10) {
      setErrorMessage("נא להזין מספר טלפון תקין (9-10 ספרות)");
      return;
    }

    // הכל תקין - מנקים שגיאות ומעבירים את הפרטים לקומפוננטת האב
    setErrorMessage("");
    onSubmit({ fullName, email, phone });
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <h3>פרטי המזמין</h3>

      <label>
        שם מלא:
        <input
          ref={nameInputRef}
          type="text"
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
          placeholder="ישראל ישראלי"
        />
      </label>

      <label>
        אימייל:
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="israel@gmail.com"
        />
      </label>

      <label>
        טלפון:
        <input
          type="tel"
          value={phone}
          onChange={(event) => setPhone(event.target.value.replace(/[^0-9]/g, ""))}
          placeholder="0501234567"
        />
      </label>

      {/* הצגת הודעת שגיאה רק אם קיימת */}
      {errorMessage && <p className="error-message">{errorMessage}</p>}

      <button type="submit" className="btn btn-primary btn-full">
        אישור הזמנה ✔
      </button>
    </form>
  );
}

export default BookingForm;
