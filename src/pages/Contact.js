function Contact() {
  return (
    <div className="contact-page">

      <div className="contact-hero">
        <h1>Contact Us</h1>
        <p>Have a question or ready to get started? Reach out and we'll get back to you fast.</p>
      </div>

      <div className="contact-container">

        <div className="contact-card">
          <span className="contact-icon">📞</span>
          <h3>Call Us</h3>
          <p>The fastest way to reach us. Call anytime for a free estimate or to schedule a job.</p>
          <a href="tel:6608152851" className="contact-link">(660) 815-2851</a>
        </div>

        <div className="contact-card">
          <span className="contact-icon">📍</span>
          <h3>Service Areas</h3>
          <p>We proudly serve the following areas and a 50-mile radius from each location.</p>
          <ul className="service-area-list">
            <li>Bevier, MO 63532</li>
            <li>Sedalia, MO 65347</li>
            <li>Marshall, MO 65340</li>
            <li>And surrounding areas</li>
          </ul>
        </div>

        <div className="contact-card">
          <span className="contact-icon">⏱️</span>
          <h3>Response Time</h3>
          <p>We respond to all inquiries within 24 hours. For urgent storm damage, call us directly.</p>
          <p className="contact-hours">Mon – Sat: 7:00am – 7:00pm</p>
        </div>

        <div className="contact-card">
          <span className="contact-icon">✅</span>
          <h3>Why Trust Us</h3>
          <p>TLC Tree Care is fully insured with 4 years of professional experience serving Missouri.</p>
          <p className="trust-badge">🛡️ Fully Insured</p>
        </div>

      </div>

      <div className="contact-cta">
        <h2>Ready to Get a Free Estimate?</h2>
        <p>Call us today or book online — we'll come out to your property at no charge.</p>
        <div className="contact-cta-buttons">
          <a href="tel:6608152851" className="call-button">📞 Call (660) 815-2851</a>
        </div>
      </div>

    </div>
  );
}

export default Contact;