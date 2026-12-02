import { useState } from "react";
import { employees } from "../data/mockData";
import {
  getMonday,
  addDays,
  toDateString,
  formatDisplayDate,
} from "../utils/dateUtils";

const weekdays = ["Ma", "Ti", "Ke", "To", "Pe", "La", "Su"];

function WeeklyCalendar({ shifts, onCellClick, onShiftClick }) {
  const [weekStart, setWeekStart] = useState(() =>
    getMonday(new Date(2026, 11, 2))
  );

  const days = Array.from({ length: 7 }, (_, index) =>
    addDays(weekStart, index)
  );

  function changeWeek(amount) {
    setWeekStart((previous) => addDays(previous, amount * 7));
  }

  return (
    <section className="calendar-section">
      <div className="calendar-header">
        <div>
          <h2>Työvuorokalenteri</h2>
          <p>
            {formatDisplayDate(days[0])} –{" "}
            {formatDisplayDate(days[6])}
          </p>
        </div>

        <div className="calendar-navigation">
          <button onClick={() => changeWeek(-1)}>←</button>

          <button
            onClick={() => setWeekStart(getMonday(new Date()))}
          >
            Tänään
          </button>

          <button onClick={() => changeWeek(1)}>→</button>
        </div>
      </div>

      <div className="calendar-scroll">
        <div className="calendar-grid">
          <div className="calendar-column-header">
            Työntekijä
          </div>

          {days.map((day, index) => (
            <div className="calendar-column-header" key={index}>
              <strong>{weekdays[index]}</strong>
              <span>{formatDisplayDate(day)}</span>
            </div>
          ))}

          {employees.map((employee) => (
            <div className="calendar-row" key={employee.id}>
              <div className="calendar-employee">
                <span className="employee-avatar">
                  {employee.name.charAt(0)}
                </span>
                <span>{employee.name}</span>
              </div>

              {days.map((day) => {
                const dateString = toDateString(day);

                const employeeShifts = shifts
                  .filter(
                    (shift) =>
                      Number(shift.employeeId) === employee.id &&
                      shift.date === dateString
                  )
                  .sort((a, b) =>
                    a.startTime.localeCompare(b.startTime)
                  );

                return (
                  <div
                    className="calendar-cell"
                    key={`${employee.id}-${dateString}`}
                  >
                    {employeeShifts.map((shift) => (
                      
                    <button
                      type="button"
                      className="calendar-shift"
                      key={shift.id}
                      onClick={() => onShiftClick?.(shift)}
                      title={`${shift.address}\n${shift.description}`}
                      aria-label={`${shift.startTime}–${shift.endTime}, ${shift.address}, ${shift.description}`}
                      >
                      <strong>
                        {shift.startTime}–{shift.endTime}
                      </strong>

                      <span>{shift.address}</span>
                      <span>{shift.description}</span>
                    </button>

                    ))}

                    <button
                      type="button"
                      className="calendar-add-button"
                      onClick={() =>
                        onCellClick(employee.id, dateString)
                      }
                      aria-label={`Lisää vuoro: ${employee.name}, ${dateString}`}
                    >
                      + Lisää
                    </button>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WeeklyCalendar;
