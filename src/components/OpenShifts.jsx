import { useState } from "react";
import { employees } from "../data/mockData";

const PAGE_SIZE = 5;

function OpenShifts({ shifts, onAssignShift }) {
  const [selectedEmployees, setSelectedEmployees] = useState({});
  const [search, setSearch] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [page, setPage] = useState(1);

  // Only shifts without an assigned employee
  const openShifts = shifts.filter(
    (shift) => shift.employeeId == null
  );

  // Search, filter and sort
  const filteredShifts = openShifts
    .filter((shift) => {
      const searchText = [
        shift.address,
        shift.customerName,
        shift.description,
        shift.customerPhone,
        shift.customerEmail,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchText.includes(
        search.trim().toLowerCase()
      );

      const matchesDate =
        !selectedDate || shift.date === selectedDate;

      return matchesSearch && matchesDate;
    })
    .sort((a, b) => {
      const first = `${a.date}T${a.startTime}`;
      const second = `${b.date}T${b.startTime}`;

      const comparison = first.localeCompare(second);

      return sortOrder === "asc"
        ? comparison
        : -comparison;
    });

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredShifts.length / PAGE_SIZE)
  );

  const currentPage = Math.min(page, totalPages);

  const visibleShifts = filteredShifts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  function handleAssign(shiftId) {
    const employeeId = Number(selectedEmployees[shiftId]);

    if (!employeeId) {
      alert("Valitse työntekijä.");
      return;
    }

    const success = onAssignShift(shiftId, employeeId);

    if (success) {
      setSelectedEmployees((previous) => {
        const updated = { ...previous };
        delete updated[shiftId];
        return updated;
      });
    }
  }

  return (
    <section className="open-shifts-section">
      <div className="open-shifts-heading">
        <h2>Avoimet vuorot</h2>

        <span className="shift-count">
          {filteredShifts.length} / {openShifts.length} vuoroa
        </span>
      </div>

      <div className="open-shifts-filters">
        <label>
          Hae kohdetta tai asiakasta
          <input
            type="search"
            placeholder="Osoite, asiakas, puhelin tai sähköposti..."
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
          />
        </label>

        <label>
          Päivämäärä
          <input
            type="date"
            value={selectedDate}
            onChange={(event) => {
              setSelectedDate(event.target.value);
              setPage(1);
            }}
          />
        </label>

        <label>
          Järjestys
          <select
            value={sortOrder}
            onChange={(event) => {
              setSortOrder(event.target.value);
              setPage(1);
            }}
          >
            <option value="asc">Vanhimmat ensin</option>
            <option value="desc">Uusimmat ensin</option>
          </select>
        </label>
      </div>

      {visibleShifts.length === 0 ? (
        <p>
          {openShifts.length === 0
            ? "Ei avoimia vuoroja."
            : "Hakuehdoilla ei löytynyt avoimia vuoroja."}
        </p>
      ) : (
        <div className="shift-list">
          {visibleShifts.map((shift) => (
            <div className="shift-card" key={shift.id}>
              <h3>{shift.address}</h3>

              <p>
                <strong>Asiakas:</strong> {shift.customerName}
              </p>

              <p>
                <strong>Puhelinnumero:</strong>{" "}
                {shift.customerPhone ? (
                  <a href={`tel:${shift.customerPhone.replace(/\s/g, "")}`}>
                    {shift.customerPhone}
                  </a>
                ) : (
                  "Ei ilmoitettu"
                )}
              </p>

              <p>
                <strong>Sähköposti:</strong>{" "}
                {shift.customerEmail ? (
                  <a href={`mailto:${shift.customerEmail}`}>
                    {shift.customerEmail}
                  </a>
                ) : (
                  "Ei ilmoitettu"
                )}
              </p>

              <p>
                <strong>Kuvaus:</strong> {shift.description}
              </p>

              <p>
                <strong>Päivämäärä:</strong> {shift.date}
              </p>

              <p>
                <strong>Aika:</strong> {shift.startTime}–
                {shift.endTime}
              </p>

              <p>
                <strong>Pinta-ala:</strong> {shift.area} m²
              </p>

              <p>
                <strong>Lemmikit:</strong>{" "}
                {shift.hasPets
                  ? shift.pets?.join(", ") || "Kyllä"
                  : "Ei"}
              </p>

              <div className="assignment-controls">
                <select
                  aria-label={`Valitse työntekijä: ${shift.address}`}
                  value={selectedEmployees[shift.id] ?? ""}
                  onChange={(event) =>
                    setSelectedEmployees((previous) => ({
                      ...previous,
                      [shift.id]: event.target.value,
                    }))
                  }
                >
                  <option value="">Valitse työntekijä</option>

                  {employees.map((employee) => (
                    <option
                      key={employee.id}
                      value={employee.id}
                    >
                      {employee.name}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  className="primary-button"
                  onClick={() => handleAssign(shift.id)}
                >
                  Määritä työntekijä
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="pagination">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => setPage(currentPage - 1)}
          >
            ← Edellinen
          </button>

          <span>
            Sivu {currentPage} / {totalPages}
          </span>

          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => setPage(currentPage + 1)}
          >
            Seuraava →
          </button>
        </div>
      )}
    </section>
  );
}

export default OpenShifts;
