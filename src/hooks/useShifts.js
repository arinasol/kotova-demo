import { useEffect, useState } from "react";
import { hasShiftConflict } from "../utils/shiftUtils";
import { loadShifts, saveShifts } from "../utils/storage";

export function useShifts() {
  const [shifts, setShifts] = useState(loadShifts);

  useEffect(() => {
    saveShifts(shifts);
  }, [shifts]);

  function addOpenShift(newShift) {
    setShifts((previous) => [
      ...previous,
      { ...newShift, employeeId: null },
    ]);

    return true;
  }

  function addEmployeeShift(newShift, employeeId) {
    const shiftToAdd = { ...newShift, employeeId };

    if (hasShiftConflict(shifts, employeeId, shiftToAdd)) {
      alert("Työntekijällä on jo vuoro valittuna ajankohtana.");
      return false;
    }

    setShifts((previous) => [
      ...previous,
      shiftToAdd,
    ]);

    return true;
  }

  function assignShift(shiftId, employeeId) {
    const shiftToAssign = shifts.find(
      (shift) => shift.id === shiftId
    );

    if (!shiftToAssign || shiftToAssign.employeeId != null) {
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

  function unassignShift(shiftId) {
    setShifts((previous) =>
      previous.map((shift) =>
        shift.id === shiftId
          ? { ...shift, employeeId: null }
          : shift
      )
    );
  }

  return {
    shifts,
    addOpenShift,
    addEmployeeShift,
    assignShift,
    unassignShift,
  };
}
