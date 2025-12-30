import Supplies from "./Supplies.jpg";

function Hero() {
  return (
    <section className="hero">
      <h2 className="section-title">Cevis Residential & Commercial Cleaning</h2>
      <p>Professional Cleaning You Can Trust.</p>

      {/* Image added */}
      <div className="hero-image">
        <img src={Supplies} alt="Cleaning supplies" />
      </div>

      <div className="hero-buttons">
        <a href="tel:+17078067511" className="btn primary">
          Call Now
        </a>

        <a
          href="mailto:cevisrandcsolution2211@gmail.com"
          className="btn primary"
        >
          Email Now
        </a>
      </div>
    </section>
  );
}

export default Hero;
