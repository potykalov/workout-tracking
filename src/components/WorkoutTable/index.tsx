import { WorkoutRow } from "../WorkoutRow";
import "./WorkoutTable.css";

export function WorkoutTable({ workouts, onDelete }) {
  return (
    <div className="data-table">
      <div className="table-header">
        <div className="col-date">Дата (ДД.ММ.ГГ)</div>
        <div className="col-distance">Пройдено км</div>
        <div className="col-actions">Действия</div>
      </div>
      <div className="table-body" id="tableBody">
        {workouts.map((workout) => (
          <WorkoutRow key={workout.date} item={workout} onDelete={onDelete} />
        ))}
        {/*
      <div class="empty-state">Нет данных о тренировках</div>
      */}
      </div>
    </div>
  );
}
