import { useState } from "react";
import { useShifts } from "./hooks/useShifts";
import CalendarAddModal from "./components/CalendarAddModal";
import OpenShifts from "./components/OpenShifts";
import ShiftDetails from "./components/ShiftDetails";
import ShiftForm from "./components/ShiftForm";
import WeeklyCalendar from "./components/WeeklyCalendar";


import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("schedule");
  const {
    shifts,
    addOpenShift,
    addEmployeeShift,
    assignShift,
    unassignShift,
  } = useShifts();
  const [selectedCell, setSelectedCell] = useState(null);
  const [selectedShiftId, setSelectedShiftId] = useState(null);
  const [showShiftForm, setShowShiftForm] = useState(false);

  function handleAddOpenShift(newShift) {
    const success = addOpenShift(newShift);

    if (success) {
      setShowShiftForm(false);
    }

    return success;
  }

  function handleAddEmployeeShift(newShift) {
    if (!selectedCell) return false;

    const success = addEmployeeShift(
      newShift,
      selectedCell.employeeId
    );

    if (success) {
      setSelectedCell(null);
    }

    return success;
  }

  function handleAssignShift(shiftId, employeeId) {
    return assignShift(shiftId, employeeId);
  }

  function handleUnassignShift(shiftId) {
    unassignShift(shiftId);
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
