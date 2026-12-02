import { useState } from "react";
import { employees } from "../data/mockData";
import { hasShiftConflict } from "../utils/shiftUtils";
import ShiftForm from "./ShiftForm";

function CalendarAddModal({
  employeeId,
  date,
  shifts,
  onAssignShift,
  onAddShift,
  onClose,
}) {
  const [activeTab, setActiveTab] = useState("existing");

  const selectedEmployeeId = Number(employeeId);

  const employee = employees.find(
    (person) => person.id === selectedEmployeeId
  );

  // Find unassigned shifts for the selected date
  const openShifts = shifts
    .filter(
      (shift) =>
        shift.employeeId == null &&
        shift.date === date
    )
    .sort((a, b) =>
      a.startTime.localeCompare(b.startTime)
    );

  function handleAssign(shift) {
    if (
      hasShiftConflict(
        shifts,
        selectedEmployeeId,
        shift
      )
    ) {
      alert("Työntekijällä on jo vuoro valittuna ajankohtana.");
      return;
    }

    const success = onAssignShift(
      shift.id,
      selectedEmployeeId
    );

    if (success) {
      onClose();
    }
  }

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
    >
      <div
        className="modal-content calendar-add-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="calendar-add-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Sulje"
        >
          ×
        </button>

        <h2 id="calendar-add-title">
          Lisää vuoro työntekijälle
        </h2>

        <div className="calendar-add-info">
          <strong>
            {employee?.name ?? "Tuntematon työntekijä"}
          </strong>
          <span>{date}</span>
        </div>

        <div
          className="calendar-add-tabs"
          role="tablist"
          aria-label="Vuoron lisäämistapa"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "existing"}
            className={activeTab === "existing" ? "active" : ""}
            onClick={() => setActiveTab("existing")}
          >
            Avoimet vuorot ({openShifts.length})
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "new"}
            className={activeTab === "new" ? "active" : ""}
            onClick={() => setActiveTab("new")}
          >
            Uusi vuoro
          </button>
        </div>

        {activeTab === "existing" ? (
          <div className="calendar-open-shifts">
            {openShifts.length === 0 ? (
              <div className="calendar-empty-state">
                <p>Ei avoimia vuoroja tälle päivälle.</p>

                <button
                  type="button"
                  className="primary-button"
                  onClick={() => setActiveTab("new")}
                >
                  + Luo uusi vuoro
                </button>
              </div>
            ) : (
              openShifts.map((shift) => {
                const hasConflict = hasShiftConflict(
                  shifts,
                  selectedEmployeeId,
                  shift
                );

                return (
                  <div
                    className="calendar-open-shift-card"
                    key={shift.id}
                  >
                    <div className="calendar-open-shift-details">
                      <strong>
                        {shift.startTime}–{shift.endTime}
                      </strong>

                      <span>{shift.address}</span>

                      <span className="calendar-shift-description">
                        {shift.description}
                      </span>

                      <small>
                        <strong>Asiakas:</strong>{" "}
                        {shift.customerName}
                      </small>

                      <small>
                        <strong>Puhelinnumero:</strong>{" "}
                        {shift.customerPhone ? (
                          <a
                            href={`tel:${shift.customerPhone.replace(/\s/g, "")}`}
                          >
                            {shift.customerPhone}
                          </a>
                        ) : (
                          "Ei ilmoitettu"
                        )}
                      </small>

                      <small>
                        <strong>Sähköposti:</strong>{" "}
                        {shift.customerEmail ? (
                          <a href={`mailto:${shift.customerEmail}`}>
                            {shift.customerEmail}
                          </a>
                        ) : (
                          "Ei ilmoitettu"
                        )}
                      </small>

                      <small>
                        <strong>Pinta-ala:</strong>{" "}
                        {shift.area ?? "Ei ilmoitettu"}
                        {shift.area != null ? " m²" : ""}
                      </small>

                      <small>
                        <strong>Lemmikit:</strong>{" "}
                        {shift.hasPets
                          ? shift.pets?.join(", ") || "Kyllä"
                          : "Ei"}
                      </small>
                    </div>

                    {hasConflict ? (
                      <span className="conflict-label">
                        Aikatauluristiriita
                      </span>
                    ) : (
                      <button
                        type="button"
                        className="primary-button"
                        onClick={() => handleAssign(shift)}
                      >
                        Määritä vuoro
                      </button>
                    )}
                  </div>
                );
              })
            )}
          </div>
        ) : (
          <div className="calendar-new-shift">
            <ShiftForm
              key={`${selectedEmployeeId}-${date}`}
              initialDate={date}
              employeeName={employee?.name ?? null}
              onAddShift={onAddShift}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default CalendarAddModal;
