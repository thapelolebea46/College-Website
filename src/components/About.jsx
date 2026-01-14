import { useState } from "react";
import "./About.scss";

// Import images
import EngineeringImg from "./images/engineering.png";
import ITImg from "./images/it.png";
import BusinessImg from "./images/business.png";
import HospitalityImg from "./images/hospitality.png";

// Data for faculties
const facultiesData = [
  {
    name: "Engineering Studies",
    image: EngineeringImg,
    info: "Engineering Studies equips students with practical and theoretical knowledge to design, build, and innovate in mechanical, civil, and electrical domains."
  },
  {
    name: "Information Technology",
    image: ITImg,
    info: "Information Technology faculty prepares students for careers in software development, networking, cybersecurity, and database management."
  },
  {
    name: "Business Management",
    image: BusinessImg,
    info: "Business Management faculty develops leaders and entrepreneurs skilled in finance, marketing, operations, and strategic management."
  },
  {
    name: "Hospitality & Tourism",
    image: HospitalityImg,
    info: "Hospitality & Tourism trains students to provide excellent service, manage hotels, events, and tourism operations professionally."
  }
];

const About = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % facultiesData.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + facultiesData.length) % facultiesData.length);
  };

  return (
    <div className="about-container">
      <h2>About Academic Excellence College</h2>
      <p className="college-info">
        Academic Excellence College is dedicated to providing high-quality education across various disciplines, nurturing talent, and preparing students for professional success.
      </p>

      <div className="carousel">
        <button className="prev" onClick={prevSlide}>&lt;</button>
        
        <div className="slide">
          <img src={facultiesData[current].image} alt={facultiesData[current].name} />
          <div className="faculty-info">
            <h3>{facultiesData[current].name}</h3>
            <p>{facultiesData[current].info}</p>
          </div>
        </div>

        <button className="next" onClick={nextSlide}>&gt;</button>
      </div>
    </div>
  );
};

export default About;
