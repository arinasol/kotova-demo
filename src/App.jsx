
import { useEffect, useState } from "react";

import CalendarAddModal from "./components/CalendarAddModal";
import OpenShifts from "./components/OpenShifts";
import ShiftDetails from "./components/ShiftDetails";
import ShiftForm from "./components/ShiftForm";
import WeeklyCalendar from "./components/WeeklyCalendar";

import { hasShiftConflict } from "./utils/shiftUtils";
import { loadShifts, saveShifts } from "./utils/storage";

import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("schedule");
  const [shifts, setShifts] = useState(loadShifts);

  const [selectedCell, setSelectedCell] = useState(null);
  const [selectedShiftId, setSelectedShiftId] = useState(null);
  const [showShiftForm, setShowShiftForm] = useState(false);

  // Save shifts whenever they change
  useEffect(() => {
    saveShifts(shifts);
  }, [shifts]);

  // Create a shift without an employee
  function handleAddOpenShift(newShift) {
    setShifts((previous) => [
      ...previous,
      { ...newShift, employeeId: null },
    ]);

    setShowShiftForm(false);
    return true;
  }

  // Create a shift for the selected calendar employee
  function handleAddEmployeeShift(newShift) {
    if (!selectedCell) return false;

    const employeeId = selectedCell.employeeId;

    const shiftToAdd = {
      ...newShift,
      employeeId,
    };

    if (hasShiftConflict(shifts, employeeId, shiftToAdd)) {
      alert("Työntekijällä on jo vuoro valittuna ajankohtana.");
      return false;
    }

    setShifts((previous) => [
      ...previous,
      shiftToAdd,
    ]);

    setSelectedCell(null);
    return true;
  }

  // Assign an existing open shift to an employee
  function handleAssignShift(shiftId, employeeId) {
    const shiftToAssign = shifts.find(
      (shift) => shift.id === shiftId
    );

    if (!shiftToAssign || shiftToAssign.employeeId !== null) {
      return false;
    }

    if (hasShiftConflict(shifts, employeeId, shiftToAssign)) {
      alert("Työntekijällä on jo vuoro valittuna ajankohtana.");
      return false;
    }

    setShifts((previous) =>
      previous.map((shift) =>
        shift.id === shiftId
          ? { ...shift, employeeId }
          : shift
      )
    );

    return true;
  }

  // Remove employee assignment without deleting the shift
  function handleUnassignShift(shiftId) {
    setShifts((previous) =>
      previous.map((shift) =>
        shift.id === shiftId
          ? { ...shift, employeeId: null }
          : shift
      )
    );

    setSelectedShiftId(null);
  }

  return (
    <main className="container">
      <header>
        <h1>Kotova Planner</h1>
        <p>Siivousvuorojen suunnittelu</p>
      </header>

      <nav className="tabs" aria-label="Vuoronäkymät">
        <button
          type="button"
          className={activeTab === "schedule" ? "active" : ""}
          onClick={() => setActiveTab("schedule")}
        >
          Kalenteri
        </button>

        <button
          type="button"
          className={activeTab === "open" ? "active" : ""}
          onClick={() => setActiveTab("open")}
        >
          Avoimet vuorot
        </button>
      </nav>

      {activeTab === "schedule" && (
        <WeeklyCalendar
          shifts={shifts}
          onCellClick={(employeeId, date) =>
            setSelectedCell({ employeeId, date })
          }
          onShiftClick={(shift) =>
            setSelectedShiftId(shift.id)
          }
        />
      )}

      {activeTab === "open" && (
        <div className="open-shifts-layout">
          <div className="new-shift-toolbar">
            <button
              type="button"
              className="primary-button"
              onClick={() =>
                setShowShiftForm((previous) => !previous)
              }
            >
              {showShiftForm
                ? "Sulje lomake"
                : "+ Lisää uusi vuoro"}
            </button>
          </div>

          {showShiftForm && (
            <div className="new-shift-form-wrapper">
              <ShiftForm onAddShift={handleAddOpenShift} />
            </div>
          )}

          <OpenShifts
            shifts={shifts}
            onAssignShift={handleAssignShift}
          />
        </div>
      )}

      {selectedCell && (
        <CalendarAddModal
          employeeId={selectedCell.employeeId}
          date={selectedCell.date}
          shifts={shifts}
          onAssignShift={handleAssignShift}
          onAddShift={handleAddEmployeeShift}
          onClose={() => setSelectedCell(null)}
        />
      )}

      {selectedShiftId !== null && (
        <ShiftDetails
          shift={shifts.find(
            (shift) => shift.id === selectedShiftId
          )}
          onUnassign={handleUnassignShift}
          onClose={() => setSelectedShiftId(null)}
        />
      )}
    </main>
  );
}

export default App;
