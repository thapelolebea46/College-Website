import { Link } from "react-router-dom";
import "./Hero.scss";
import heroImage from "./images/hero.png";


const Hero = () => {

  return (
    <section className="hero" style={{ backgroundImage: `url(${heroImage})` }}>
      <div className="hero__overlay"></div>

      <div className="hero__content">
        <h1>
          Academic Excellence <span>College</span>
        </h1>

        <p className="hero__quote">
          “Empowering minds, shaping futures, and building leaders for tomorrow.”
        </p>

        <div className="hero__buttons">
          <Link to="/apply" className="btn primary">Apply Now</Link>
          <Link to="/faculties" className="btn secondary">Explore Courses</Link>
          <Link to="/deadlines" className="deadlines">DEADLINES</Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
