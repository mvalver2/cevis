function Contact() {
  return (
    <section id="contact" className="contact-section">
      <h2 className="section-title">Contact Us</h2>
      
      <p className="contact-hours">
        🕗 Contact Hours: 8:00 AM – 6:00 PM
      </p>
      
      <div className="contact-cards">
        {/* Angel Card */}
        <div className="contact-card">
          <div className="contact-icon">👨‍💼</div>
          <h3>Angel</h3>
          <p>📞 <a href="tel:+17078067511">(707) 806-7511</a></p>
        </div>

        {/* Blanca Card */}
        <div className="contact-card">
          <div className="contact-icon">👩‍💼</div>
          <h3>Blanca</h3>
          <p>📞 <a href="tel:+17074774401">(707) 477-4401</a></p>
        </div>

        {/* Email Card */}
        <div className="contact-card">
          <div className="contact-icon">📧</div>
          <h3>Email</h3>
          <p><a href="mailto:cevisrandcsolutions2211@gmail.com">cevisrandcsolutions2211@gmail.com</a></p>
        </div>

        {/* Location Card */}
        <div className="contact-card">
          <div className="contact-icon">📍</div>
          <h3>Location</h3>
          <p>Santa Rosa, California</p>
        </div>
      </div>

    </section>
  );
}

export default Contact;
