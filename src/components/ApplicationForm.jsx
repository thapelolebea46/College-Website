import { useState } from "react";
import "./ApplicationForm.scss";
import { FaCheckCircle } from "react-icons/fa";

const ApplicationForm = () => {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    highestGrade: "",
    school: "",
    faculty: "",
    course: "",
    studyMode: ""
  });

  const progressPercent = (step / 3) * 100;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateStep = () => {
    if (step === 1) {
      return (
        formData.firstName &&
        formData.lastName &&
        formData.email &&
        formData.phone
      );
    }
    if (step === 2) {
      return formData.highestGrade && formData.school;
    }
    if (step === 3) {
      return formData.faculty && formData.course && formData.studyMode;
    }
    return false;
  };

  const nextStep = () => {
    if (validateStep()) setStep(step + 1);
    else alert("Please complete all required fields.");
  };

  const prevStep = () => setStep(step - 1);

  const handleSubmit = () => {
    if (!validateStep()) {
      alert("Please complete all selections.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 2000);
  };

  return (
    <div className="application-container">
      <h1>Online Application</h1>

      {/* Progress Bar */}
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${progressPercent}%` }}
        ></div>
      </div>

      {/* Step Indicators */}
      <div className="steps">
        <div className={step === 1 ? "active" : ""}>Personal Info</div>
        <div className={step === 2 ? "active" : ""}>Education</div>
        <div className={step === 3 ? "active" : ""}>Course</div>
      </div>

      {!submitted && (
        <div className="form-card">
          {/* STEP 1 */}
          {step === 1 && (
            <>
              <h3>Personal Information</h3>
              <input name="firstName" placeholder="First Name" onChange={handleChange} />
              <input name="lastName" placeholder="Last Name" onChange={handleChange} />
              <input name="email" type="email" placeholder="Email Address" onChange={handleChange} />
              <input name="phone" placeholder="Phone Number" onChange={handleChange} />
            </>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <>
              <h3>Educational Details</h3>
              <input name="highestGrade" placeholder="Highest Grade Passed" onChange={handleChange} />
              <input name="school" placeholder="Last School / Institution" onChange={handleChange} />
            </>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <>
              <h3>Course Selection</h3>

              <select name="faculty" onChange={handleChange}>
                <option value="">Select Faculty</option>
                <option>Engineering Studies</option>
                <option>Information Technology</option>
                <option>Business Management</option>
                <option>Hospitality & Tourism</option>
              </select>

              <select name="course" onChange={handleChange}>
                <option value="">Select Course</option>
                <option>Electrical Engineering</option>
                <option>Software Development</option>
                <option>Entrepreneurship</option>
                <option>Hotel Management</option>
              </select>

              {/* Study Mode */}
              <h4>Intended Mode of Study</h4>
              <div className="radio-group">
                <label>
                  <input
                    type="radio"
                    name="studyMode"
                    value="Full-Time"
                    onChange={handleChange}
                  />
                  Full-Time Study
                </label>

                <label>
                  <input
                    type="radio"
                    name="studyMode"
                    value="Part-Time"
                    onChange={handleChange}
                  />
                  Part-Time Study
                </label>

               
              </div>
            </>
          )}

          {/* Buttons */}
          <div className="buttons">
            {step > 1 && (
              <button className="secondary" onClick={prevStep}>
                Back
              </button>
            )}

            {step < 3 && (
              <button className="primary" onClick={nextStep}>
                Next
              </button>
            )}

            {step === 3 && (
              <button className="primary" onClick={handleSubmit}>
                Submit Application
              </button>
            )}
          </div>
        </div>
      )}

      {/* LOADING */}
      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Submitting Application...</p>
        </div>
      )}

      {/* SUCCESS */}
      {submitted && (
        <div className="success">
          <FaCheckCircle />
          <h2>SUBMITTED</h2>
          <p>Your application was submitted successfully.</p>
        </div>
      )}
    </div>
  );
};

export default ApplicationForm;
