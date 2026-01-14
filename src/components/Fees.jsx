import { Link } from "react-router-dom";
import "./Fees.scss";

const feesData = [
  {
    faculty: "Engineering Studies",
    registration: "R1,500",
    yearly: "R28,000",
    monthly: "R2,800"
  },
  {
    faculty: "Information Technology",
    registration: "R1,500",
    yearly: "R25,000",
    monthly: "R2,500"
  },
  {
    faculty: "Business Management",
    registration: "R1,200",
    yearly: "R18,000",
    monthly: "R1,800"
  },
  {
    faculty: "Hospitality & Tourism",
    registration: "R1,200",
    yearly: "R20,000",
    monthly: "R2,000"
  },
  {
    faculty: "Education & ECD",
    registration: "R1,000",
    yearly: "R16,000",
    monthly: "R1,600"
  },
  {
    faculty: "Office Administration",
    registration: "R1,000",
    yearly: "R15,000",
    monthly: "R1,500"
  },
  {
    faculty: "Public Management",
    registration: "R1,200",
    yearly: "R17,000",
    monthly: "R1,700"
  },
  {
    faculty: "Logistics & Supply Chain",
    registration: "R1,500",
    yearly: "R22,000",
    monthly: "R2,200"
  },
  {
    faculty: "Supply Chain",
    registration: "R1,500",
    yearly: "R21,000",
    monthly: "R2,100"
  },
  {
    faculty: "Business Studies",
    registration: "R1,000",
    yearly: "R14,000",
    monthly: "R1,400"
  }
];

const Fees = () => {
  return (
    <div className="fees-container">
      <h1>Study Fees</h1>

      <p className="fees-intro">
        Study fees are calculated according to faculty.  
        An <strong>application fee of R200</strong> is required for each application.
        Flexible payment options are available for all programmes.
      </p>

      <div className="fees-table-wrapper">
        <table className="fees-table">
          <thead>
            <tr>
              <th>Faculty</th>
              <th>Registration Fee</th>
              <th>Yearly Fees</th>
              <th>Monthly Fees</th>
            </tr>
          </thead>
          <tbody>
            {feesData.map((item, index) => (
              <tr key={index}>
                <td>{item.faculty}</td>
                <td>{item.registration}</td>
                <td>{item.yearly}</td>
                <td>{item.monthly}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="fees-cta">
        <Link to="/apply" className="fee-btn">
          APPLY NOW
        </Link>
        
      </div>
    </div>
  );
};

export default Fees;
