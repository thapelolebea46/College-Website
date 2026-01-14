import "./Contact.scss";

const campusesContact = [
  {
    name: "Johannesburg Campus",
    phone: "(011) 123-4567",
    email: "jhb@academicexcellence.co.za",
  },
  {
    name: "Pretoria Campus",
    phone: "(012) 987-6543",
    email: "pta@academicexcellence.co.za",
  },
  {
    name: "Polokwane Campus",
    phone: "(015) 555-8899",
    email: "plk@academicexcellence.co.za",
  },
  {
    name: "Durban Campus",
    phone: "(031) 222-3344",
    email: "durban@academicexcellence.co.za",
  },
];

const Contact = () => {
  return (
    <div className="contact-container">
      <h1>Contact Us</h1>
      <p className="contact-intro">
        For inquiries about applications, registrations, or any general questions,
        please reach out to the appropriate campus below.
      </p>

      <div className="contact-grid">
        {campusesContact.map((campus, index) => (
          <div className="contact-card" key={index}>
            <h3>{campus.name}</h3>
            <p>
              <b>Phone:</b> {campus.phone}
            </p>
            <p>
              <b>Email:</b> {campus.email}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Contact;
