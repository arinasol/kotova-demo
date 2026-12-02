import { employees } from "../data/mockData";

function ShiftDetails({ shift, onUnassign, onClose }) {
  if (!shift) return null;

  const employee = employees.find(
    (person) => person.id === Number(shift.employeeId)
  );

  const formattedDate = new Intl.DateTimeFormat("fi-FI").format(
    new Date(`${shift.date}T12:00:00`)
  );

  function handleUnassign() {
    const confirmed = window.confirm(
      "Haluatko poistaa työntekijän määrityksen? Vuoro siirtyy avoimiin vuoroihin."
    );

    if (!confirmed) return;

    onUnassign(shift.id);
  }

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
    >
      <div
        className="modal-content shift-details-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="shift-details-title"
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

        <div className="shift-details-header">
          <h2 id="shift-details-title">Vuoron tiedot</h2>
          <span className="shift-status">
            {shift.employeeId === null
              ? "Avoin"
              : "Suunniteltu"}
          </span>
        </div>

        <div className="shift-details-content">
          <div className="detail-item">
            <span className="detail-label">Osoite</span>
            <strong>{shift.address}</strong>
          </div>

          <div className="detail-item">
            <span className="detail-label">Työn kuvaus</span>
            <p>{shift.description}</p>
          </div>

          <div className="detail-item">
            <span className="detail-label">
              Päivämäärä ja aika
            </span>
            <strong>
              {formattedDate} · {shift.startTime}–
              {shift.endTime}
            </strong>
          </div>

          <div className="detail-item">
            <span className="detail-label">Asiakas</span>
            <strong>{shift.customerName}</strong>
          </div>

          <div className="shift-details-grid">
            <div className="detail-item">
              <span className="detail-label">
                Puhelinnumero
              </span>
              <a href={`tel:${shift.customerPhone}`}>
                {shift.customerPhone}
              </a>
            </div>

            <div className="detail-item">
              <span className="detail-label">
                Sähköposti
              </span>
              <a href={`mailto:${shift.customerEmail}`}>
                {shift.customerEmail}
              </a>
            </div>
          </div>

          <div className="shift-details-grid">
            <div className="detail-item">
              <span className="detail-label">
                Pinta-ala
              </span>
              <strong>{shift.area} m²</strong>
            </div>

            <div className="detail-item">
              <span className="detail-label">
                Lemmikit
              </span>
              <strong>
                {shift.hasPets
                  ? shift.pets?.join(", ") || "Kyllä"
                  : "Ei"}
              </strong>
            </div>
          </div>

          <div className="shift-details-employee">
            <span className="detail-label">
              Työntekijä
            </span>
            <strong>
              {employee?.name ?? "Ei työntekijää"}
            </strong>
          </div>
        </div>

        {shift.employeeId !== null && (
          <button
            type="button"
            className="unassign-button"
            onClick={handleUnassign}
          >
            Poista työntekijän määritys
          </button>
        )}
      </div>
    </div>
  );
}

export default ShiftDetails;
