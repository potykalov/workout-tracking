import "./DataTable.css";

export function DataTable() {
  return (
    <div className="data-table">
      <div className="table-header">
        <div className="col-date">Дата (ДД.ММ.ГГ)</div>
        <div className="col-distance">Пройдено км</div>
        <div className="col-actions">Действия</div>
      </div>
      <div className="table-body" id="tableBody">
        {/*
      <div class="empty-state">Нет данных о тренировках</div>
      */}
        <div className="table-row" data-date="2019-07-20">
          <div className="col-date">20.07.2019</div>
          <div className="col-distance">5.7</div>
          <div className="col-actions">
            <button className="action-btn edit-btn" title="Редактировать">
              ✎
            </button>
            <button className="action-btn delete-btn" title="Удалить">
              ✕
            </button>
          </div>
        </div>
        <div className="table-row" data-date="2019-07-19">
          <div className="col-date">19.07.2019</div>
          <div className="col-distance">14.2</div>
          <div className="col-actions">
            <button className="action-btn edit-btn" title="Редактировать">
              ✎
            </button>
            <button className="action-btn delete-btn" title="Удалить">
              ✕
            </button>
          </div>
        </div>
        <div className="table-row" data-date="2019-07-18">
          <div className="col-date">18.07.2019</div>
          <div className="col-distance">3.4</div>
          <div className="col-actions">
            <button className="action-btn edit-btn" title="Редактировать">
              ✎
            </button>
            <button className="action-btn delete-btn" title="Удалить">
              ✕
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
