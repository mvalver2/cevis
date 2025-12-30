import Family from "./Fams.jpg";
import Years from "./Years.jpg";
import Spanish from "./Spanish.png";

function About() {
  return (
    <section id="about" className="about-section">
      <h2 className="section-title">About Us</h2>
      <p className="about-intro">
        We are a <strong>family-owned business</strong> based in <strong>Santa Rosa, California</strong>, proudly serving the Bay Area. With over <strong>5 years of experience</strong>, we provide professional cleaning services with care, reliability, and attention to detail. We speak <strong>English and Spanish</strong> and treat every home and business like our own.
      </p>

      <div className="about-cards">
        <div className="about-card">
          {/* Add the image at the top of the card */}
          <img src={Family} alt="Our family" className="about-image" />
          <h3>Our Story</h3>
          <p>
            We are a married couple running Cevis Cleaning with our family. Our goal is to bring professional, trustworthy cleaning to homes and businesses across the Bay Area.
          </p>
        </div>

        <div className="about-card">
          <img src={Years} alt="Years of experience" className="about-image" />
          <h3>Experience & Service</h3>
          <p>
            Over 5 years of experience in residential and commercial cleaning, always putting customer satisfaction first. Open 7 days a week, 24 hours a day for your convenience.
          </p>
        </div>

        <div className="about-card">
          <img src={Spanish} alt="Bilingual service" className="about-image" />
          <h3>Bilingual & Local</h3>
          <p>
            We proudly serve our local community in Santa Rosa and the surrounding Bay Area, communicating fluently in English and Spanish to meet your needs.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
