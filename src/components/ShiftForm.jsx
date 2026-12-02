import { useState } from "react";

const petOptions = ["Kissa", "Koira", "Kani", "Muu"];

// Available times from 08:00 to 21:00, every 30 minutes
const timeOptions = [];

for (let hour = 8; hour <= 21; hour++) {
  for (const minute of ["00", "30"]) {
    if (hour === 21 && minute === "30") continue;

    timeOptions.push(
      `${String(hour).padStart(2, "0")}:${minute}`
    );
  }
}

// Create an empty form with an optional preselected date
function createInitialForm(initialDate = "") {
  return {
    customerName: "",
    address: "",
    description: "",
    customerPhone: "",
    customerEmail: "",
    area: "",
    hasPets: false,
    pets: [],
    date: initialDate,
    startTime: "",
    endTime: "",
  };
}

function ShiftForm({
  onAddShift,
  initialDate = "",
  employeeName = null,
}) {
  const [form, setForm] = useState(() =>
    createInitialForm(initialDate)
  );

  const [error, setError] = useState("");

  // Update text, date, number and select fields
  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,

      // Reset end time if it is no longer valid
      ...(name === "startTime" &&
      previous.endTime &&
      value >= previous.endTime
        ? { endTime: "" }
        : {}),
    }));

    setError("");
  }

  // Add or remove a selected pet
  function handlePetChange(pet) {
    setForm((previous) => ({
      ...previous,
      pets: previous.pets.includes(pet)
        ? previous.pets.filter((item) => item !== pet)
        : [...previous.pets, pet],
    }));

    setError("");
  }

  // Show or hide pet selection
  function handleHasPetsChange(value) {
    const hasPets = value === "yes";

    setForm((previous) => ({
      ...previous,
      hasPets,
      pets: hasPets ? previous.pets : [],
    }));

    setError("");
  }

  // Validate and submit the new shift
  function handleSubmit(event) {
    event.preventDefault();

    // Required fields
    if (
      !form.customerName.trim() ||
      !form.address.trim() ||
      !form.description.trim() ||
      !form.customerPhone.trim() ||
      !form.customerEmail.trim() ||
      !form.area ||
      !form.date ||
      !form.startTime ||
      !form.endTime
    ) {
      setError("Täytä kaikki pakolliset kentät.");
      return;
    }

    // Phone number validation
    const phoneDigits = form.customerPhone.replace(/\D/g, "");

    if (phoneDigits.length < 6 || phoneDigits.length > 15) {
      setError("Tarkista puhelinnumero.");
      return;
    }

    // Area validation
    if (
      !Number.isFinite(Number(form.area)) ||
      Number(form.area) <= 0
    ) {
      setError("Pinta-alan tulee olla positiivinen luku.");
      return;
    }

    // Time validation
    if (form.startTime >= form.endTime) {
      setError("Päättymisajan tulee olla alkamisajan jälkeen.");
      return;
    }

    // At least one pet must be selected if pets are present
    if (form.hasPets && form.pets.length === 0) {
      setError("Valitse vähintään yksi lemmikki.");
      return;
    }

    const newShift = {
      id: crypto.randomUUID(),
      employeeId: null,
      customerName: form.customerName.trim(),
      address: form.address.trim(),
      description: form.description.trim(),
      customerPhone: form.customerPhone.trim(),
      customerEmail: form.customerEmail.trim(),
      area: Number(form.area),
      hasPets: form.hasPets,
      pets: form.hasPets ? [...form.pets] : [],
      date: form.date,
      startTime: form.startTime,
      endTime: form.endTime,
    };

    // App.jsx decides whether the shift is open or assigned
    const success = onAddShift(newShift);

    if (success === false) return;

    setForm(createInitialForm(initialDate));
    setError("");
  }

  return (
    <section className="shift-form-section">
      <h2>Lisää uusi siivousvuoro</h2>

      <p className="form-description">
        {employeeName
          ? `Uusi vuoro lisätään suoraan työntekijälle: ${employeeName}.`
          : "Uusi vuoro lisätään avoimiin vuoroihin."}
      </p>

      <form onSubmit={handleSubmit} className="shift-form">
        <label>
          Asiakas *
          <input
            type="text"
            name="customerName"
            value={form.customerName}
            onChange={handleChange}
            placeholder="Asiakkaan nimi"
            required
          />
        </label>

        <label>
          Osoite *
          <input
            type="text"
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Katuosoite, kaupunki"
            required
          />
        </label>

        <label>
          Kuvaus *
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Siivouksen kuvaus"
            rows={3}
            required
          />
        </label>

        <div className="form-two-columns">
          <label>
            Puhelinnumero *
            <input
              type="tel"
              name="customerPhone"
              value={form.customerPhone}
              onChange={handleChange}
              placeholder="+358 40 123 4567"
              required
            />
          </label>

          <label>
            Sähköposti *
            <input
              type="email"
              name="customerEmail"
              value={form.customerEmail}
              onChange={handleChange}
              placeholder="asiakas@example.com"
              required
            />
          </label>
        </div>

        <label>
          Pinta-ala (m²) *
          <input
            type="number"
            name="area"
            value={form.area}
            onChange={handleChange}
            min="0.5"
            step="0.5"
            placeholder="Esim. 75"
            required
          />
        </label>

        <fieldset className="pets-fieldset">
          <legend>Onko kohteessa lemmikkejä?</legend>

          <label>
            <input
              type="radio"
              name="hasPets"
              checked={!form.hasPets}
              onChange={() => handleHasPetsChange("no")}
            />
            Ei
          </label>

          <label>
            <input
              type="radio"
              name="hasPets"
              checked={form.hasPets}
              onChange={() => handleHasPetsChange("yes")}
            />
            Kyllä
          </label>
        </fieldset>

        {form.hasPets && (
          <fieldset className="pets-fieldset">
            <legend>Valitse lemmikit</legend>

            {petOptions.map((pet) => (
              <label key={pet}>
                <input
                  type="checkbox"
                  checked={form.pets.includes(pet)}
                  onChange={() => handlePetChange(pet)}
                />
                {pet}
              </label>
            ))}
          </fieldset>
        )}

        <label>
          Päivämäärä *
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
          />
        </label>

        <div className="form-two-columns">
          <label>
            Alkaa *
            <select
              name="startTime"
              value={form.startTime}
              onChange={handleChange}
              required
            >
              <option value="">Valitse aika</option>

              {timeOptions.slice(0, -1).map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
          </label>

          <label>
            Päättyy *
            <select
              name="endTime"
              value={form.endTime}
              onChange={handleChange}
              required
            >
              <option value="">Valitse aika</option>

              {timeOptions
                .filter(
                  (time) =>
                    !form.startTime || time > form.startTime
                )
                .map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
            </select>
          </label>
        </div>

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="primary-button">
          {employeeName
            ? "Lisää vuoro työntekijälle"
            : "Lisää avoin vuoro"}
        </button>
      </form>
    </section>
  );
}

export default ShiftForm;
