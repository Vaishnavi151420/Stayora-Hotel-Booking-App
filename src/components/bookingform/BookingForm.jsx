
import { useFormik } from "formik";
import { inititialValue } from "../../assets/assests";
import { useNavigate } from "react-router-dom";
import "./bookingForm.css";

export default function BookingForm() {
  const navigate = useNavigate();

  const { handleChange, handleSubmit, values } = useFormik({
    initialValues: inititialValue,

    onSubmit: (values, { resetForm }) => {
      const query = new URLSearchParams(values).toString();

      navigate(`/hotel?${query}`);
      resetForm();
    },
  });

  return (
    <form
      className="booking-form bg-white rounded-3 shadow p-3 d-flex align-items-center"
      onSubmit={handleSubmit}
    >
      <div className="flex-fill px-3 border-end">
        <label className="form-label fw-semibold mb-2">
          Destination
        </label>

        <select
          className="form-select border-2 shadow-none"
          name="destination"
          required
          value={values.destination}
          onChange={handleChange}
        >
          <option value="">Where to?</option>
          <option value="Dubai">Dubai</option>
          <option value="Malaysia">Malaysia</option>
          <option value="Bali">Bali</option>
          <option value="Thailand">Thailand</option>
          <option value="London">London</option>
          <option value="Paris">Paris</option>
        </select>
      </div>

      <div className="flex-fill px-3 border-end">
        <label className="form-label fw-semibold mb-2">
          Check-in
        </label>

        <input
          type="date"
          className="form-control border-2 shadow-none"
          name="checkin"
          min={new Date().toISOString().split("T")[0]}
          required
          value={values.checkin}
          onChange={handleChange}
        />
      </div>

      <div className="flex-fill px-3 border-end">
        <label className="form-label fw-semibold mb-2">
          Check-out
        </label>

        <input
          type="date"
          className="form-control border-2 shadow-none"
          name="checkout"
          min={values.checkin || new Date().toISOString().split("T")[0]}
          required
          value={values.checkout}
          onChange={handleChange}
        />
      </div>

      <div className="flex-fill px-3">
        <label className="form-label fw-semibold mb-2">
          People
        </label>

        <input
          type="number"
          className="form-control border-2 shadow-none"
          name="people"
          min="1"
          max="20"
          required
          value={values.people}
          onChange={handleChange}
        />
      </div>

      <button type="submit" className="btn search-btn px-4 py-2">
        Search Hotels
      </button>
    </form>
  );
}
