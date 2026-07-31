function Home({ setCurrentPage }) {
  return (
    <div>

      {/* Hero Banner */}
      <div className="hero">
        <div className="hero-overlay">
          <h1>Expert Tree Care You Can Trust</h1>
          <p>Professional tree removal, trimming, and stump grinding across Bevier, Sedalia, and Marshall, MO.</p>
          <div className="hero-buttons">
            <button onClick={() => setCurrentPage('booking')}>Book a Free Estimate</button>
            <a href="tel:6608152851" className="hero-call-button">📞 (660) 815-2851</a>
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="why-us">
        <h2>Why Choose TLC Tree Care?</h2>
        <div className="why-us-grid">
          <div className="why-card">
            <h3>🌳 4 Years Experience</h3>
            <p>Trusted by homeowners across Missouri for professional, reliable tree care.</p>
          </div>
          <div className="why-card">
            <h3>⚡ Fast & Reliable</h3>
            <p>We show up on time and get the job done right the first time.</p>
          </div>
          <div className="why-card">
            <h3>💰 Fair Pricing</h3>
            <p>Transparent quotes with no hidden fees or surprises.</p>
          </div>
          <div className="why-card">
            <h3>✅ Fully Insured</h3>
            <p>Licensed and insured for your complete peace of mind.</p>
          </div>
        </div>
      </div>

      {/* Call To Action */}
      <div className="cta">
        <h2>Ready to Get Started?</h2>
        <p>Contact us today for a free estimate on any tree service.</p>
        <button onClick={() => setCurrentPage('booking')}>Book Now</button>
      </div>

    </div>
  );
}

export default Home;