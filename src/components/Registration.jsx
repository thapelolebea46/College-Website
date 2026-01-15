import { useState } from "react";
import { FaCheckCircle } from "react-icons/fa";
import "./Registration.scss";

const modulesData = {
  "Electrical Engineering": [
    { name: "Circuit Analysis", fee: 1200 },
    { name: "Electronics", fee: 1300 },
    { name: "Power Systems", fee: 1500 }
  ],
  "Software Development": [
    { name: "JavaScript", fee: 1100 },
    { name: "Databases", fee: 1200 },
    { name: "Web Project", fee: 1600 }
  ],
  "Business Management": [
    { name: "Marketing", fee: 1000 },
    { name: "Financial Management", fee: 1200 },
    { name: "Entrepreneurship", fee: 1300 }
  ]
};

const Registration = () => {
  const [form, setForm] = useState({
    studentNumber: "",
    fullName: "",
    course: "",
    modules: []
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const toggleModule = (module) => {
    setForm((prev) => ({
      ...prev,
      modules: prev.modules.includes(module)
        ? prev.modules.filter((m) => m !== module)
        : [...prev.modules, module]
    }));
  };

  const totalFee = form.modules.reduce((sum, mod) => {
    const fee =
      modulesData[form.course]?.find((m) => m.name === mod)?.fee || 0;
    return sum + fee;
  }, 500); // Base registration fee

  const submitRegistration = () => {
    if (
      !form.studentNumber ||
      !form.fullName ||
      !form.course ||
      form.modules.length === 0
    ) {
      alert("Please complete all registration details.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 2000);
  };

  return (
    <div className="registration-container">
      <h1>Student Registration</h1>

      {!submitted && (
        <div className="registration-card">
          <input
            name="studentNumber"
            placeholder="Student Number"
            onChange={handleChange}
          />

          <input
            name="fullName"
            placeholder="Full Names"
            onChange={handleChange}
          />

          <select name="course" onChange={handleChange}>
            <option value="">Select Course</option>
            {Object.keys(modulesData).map((course) => (
              <option key={course}>{course}</option>
            ))}
          </select>

          {form.course && (
            <>
              <h3>Select Modules</h3>
              <div className="modules">
                {modulesData[form.course].map((m) => (
                  <label key={m.name}>
                    <input
                      type="checkbox"
                      onChange={() => toggleModule(m.name)}
                    />
                    {m.name} – R{m.fee}
                  </label>
                ))}
              </div>
            </>
          )}

          {form.modules.length > 0 && (
            <div className="payment-box">
              <h3>Registration Fee Summary</h3>
              <p><b>Total Amount:</b> R{totalFee}</p>

              <div className="bank-details">
                <p><b>Bank:</b> Academic Bank</p>
                <p><b>Account Name:</b> Academic Excellence College</p>
                <p><b>Account Number:</b> 1234567890</p>
                <p><b>Reference:</b> {form.studentNumber}</p>
              </div>
            </div>
          )}

          <button className="submit-btn" onClick={submitRegistration}>
            Submit Registration
          </button>
        </div>
      )}

      {/* LOADING */}
      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Submitting registration...</p>
        </div>
      )}

      {/* SUCCESS */}
      {submitted && (
        <div className="success">
          <FaCheckCircle />
          <h2>Registration Submitted</h2>
          <p>Awaiting registration payment confirmation.</p>
        </div>
      )}
    </div>
  );
};

export default Registration;
