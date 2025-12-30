import Cleaning from "./Cleaning.png";
import Products from "./Products.jpg";  

function Services() {
  return (
    <section id="services" className="services-section">
      <h2 className="section-title">Our Services</h2>
      <p className="services-subtitle">
        We are available <strong>7 days a week, 24 hours a day</strong> to provide professional cleaning services.
      </p>

      <div className="services-cards">
        {/* Residential Cleaning Card */}
        <div className="service-card">
          <img src={Cleaning} alt="Residential Cleaning" className="service-image" />
          <h3>Residential Cleaning</h3>
          <p className="service-description">
            Our residential cleaning services ensure your home is sparkling clean. 
            We cover kitchens, bathrooms, bedrooms, and living spaces with professional care.
          </p>
        </div>

        {/* Commercial Cleaning Card */}
        <div className="service-card">
          <img src={Products} alt="Commercial Cleaning" className="service-image" />
          <h3>Commercial Cleaning</h3>
          <p className="service-description">
            Professional cleaning for offices, stores, and commercial spaces. 
            We provide reliable and flexible service to suit your business schedule.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Services;
