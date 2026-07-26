// קומפוננטת מפת מושבים - מציגה את אולם הקולנוע ומאפשרת בחירת מושבים
// מקבלת דרך Props את המושבים התפוסים, המושבים שנבחרו ופונקציה לבחירת מושב
const ROWS = 6; // מספר שורות באולם
const SEATS_IN_ROW = 8; // מספר מושבים בכל שורה

function SeatMap({ occupiedSeats, selectedSeats, onSeatClick }) {
  // פונקציה שמחזירה את ה-class המתאים לכל מושב לפי המצב שלו
  function getSeatClass(seatId) {
    if (occupiedSeats.includes(seatId)) {
      return "seat occupied";
    }
    if (selectedSeats.includes(seatId)) {
      return "seat selected";
    }
    return "seat";
  }

  // בונים מערך של שורות, וכל שורה מכילה מערך של מושבים
  const rows = [];
  for (let row = 1; row <= ROWS; row++) {
    const seats = [];
    for (let seatNum = 1; seatNum <= SEATS_IN_ROW; seatNum++) {
      seats.push(row + "-" + seatNum);
    }
    rows.push(seats);
  }

  return (
    <div className="seat-map">
      {/* המסך של האולם */}
      <div className="screen">מ ס ך</div>

      {/* ציור כל השורות והמושבים */}
      {rows.map((seats, rowIndex) => (
        <div key={rowIndex} className="seat-row">
          <span className="row-label">{rowIndex + 1}</span>
          {seats.map((seatId) => (
            <button
              key={seatId}
              className={getSeatClass(seatId)}
              onClick={() => onSeatClick(seatId)}
              disabled={occupiedSeats.includes(seatId)}
              title={"שורה " + seatId.split("-")[0] + ", מושב " + seatId.split("-")[1]}
            ></button>
          ))}
        </div>
      ))}

      {/* מקרא - הסבר על צבעי המושבים */}
      <div className="seat-legend">
        <span><span className="seat demo"></span> פנוי</span>
        <span><span className="seat demo selected"></span> נבחר</span>
        <span><span className="seat demo occupied"></span> תפוס</span>
      </div>
    </div>
  );
}

export default SeatMap;
