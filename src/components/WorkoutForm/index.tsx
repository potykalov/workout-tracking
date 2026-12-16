import { useState } from "react";
import "./WorkoutForm.css";

export function WorkoutForm() {
  const [date, setDate] = useState("");
  const [distance, setDistance] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const workout = {
      date,
      distance: Number(distance),
    };

    console.log(workout);
  };

  return (
    <form id="trainingForm" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="date">Дата (ДД.ММ.ГГ)</label>
          <input
            type="text"
            id="date"
            name="date"
            placeholder="20.07.2019"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
            }}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="distance">Пройдено км</label>
          <input
            type="number"
            id="distance"
            name="distance"
            placeholder="5.7"
            step="0.1"
            min={0}
            value={distance}
            onChange={(e) => {
              setDistance(e.target.value);
            }}
            required
          />
        </div>
        <button type="submit" className="submit-btn">
          OK
        </button>
      </div>
    </form>
  );
}
