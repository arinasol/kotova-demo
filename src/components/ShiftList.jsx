import { employees } from "../data/mockData";

function ShiftList({ shifts }) {
  const assignedShifts = shifts.filter(
    (shift) => shift.employeeId !== null
  );

  return (
    <section>
      <h2>Suunnitellut vuorot</h2>

      {assignedShifts.length === 0 ? (
        <p>Ei suunniteltuja vuoroja.</p>
      ) : (
        <div className="shift-list">
          {assignedShifts.map((shift) => {
            const employee = employees.find(
              (person) => person.id === Number(shift.employeeId)
            );

            return (
              <div className="shift-card" key={shift.id}>
                <h3>{employee?.name ?? "Tuntematon työntekijä"}</h3>

                <p><strong>Osoite:</strong> {shift.address}</p>
                <p><strong>Kuvaus:</strong> {shift.description}</p>
                <p><strong>Päivämäärä:</strong> {shift.date}</p>
                <p>
                  <strong>Aika:</strong> {shift.startTime}–{shift.endTime}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default ShiftList;
