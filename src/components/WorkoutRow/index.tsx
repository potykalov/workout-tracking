import { formatDate } from "../../utils/formatDate";
import "./WorkoutRow.css";

export function WorkoutRow({ item: { date, distance }, onDelete }) {
  const formattedDate = formatDate(date);

  return (
    <div className="table-row">
      <div className="col-date">{formattedDate}</div>
      <div className="col-distance">{distance}</div>
      <div className="col-actions">
        <button className="action-btn edit-btn" title="Редактировать">
          ✎
        </button>
        <button
          className="action-btn delete-btn"
          title="Удалить"
          onClick={() => onDelete(date)}
        >
          ✕
        </button>
      </div>
    </div>
  );
}
