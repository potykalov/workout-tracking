import "./TrainingForm.css";

export function TraininForm() {
  return (
    <form id="trainingForm">
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="date">Дата (ДД.ММ.ГГ)</label>
          <input
            type="text"
            id="date"
            name="date"
            placeholder="20.07.2019"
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
