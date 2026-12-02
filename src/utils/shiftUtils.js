export function hasShiftConflict(shifts, employeeId, shiftToAssign) {
  // Open shifts do not belong to an employee
  if (employeeId === null || employeeId === "") {
    return false;
  }

  const selectedEmployeeId = Number(employeeId);

  return shifts.some((shift) => {
    // Ignore the same shift
    if (shift.id === shiftToAssign.id) {
      return false;
    }

    // Only check the selected employee
    if (Number(shift.employeeId) !== selectedEmployeeId) {
      return false;
    }

    // Only check shifts on the same date
    if (shift.date !== shiftToAssign.date) {
      return false;
    }

    // Check whether the time intervals overlap
    return (
      shiftToAssign.startTime < shift.endTime &&
      shiftToAssign.endTime > shift.startTime
    );
  });
}
