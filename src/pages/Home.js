function Home({ setCurrentPage }) {
  return (
    <div>

      {/* Hero Section */}
      <div className="hero">
        <h1>Expert Tree Care You Can Trust</h1>
        <p>Serving your area with professional tree removal, trimming, and stump grinding.</p>
        <button onClick={() => setCurrentPage('booking')}>Book a Free Estimate</button>
      </div>

      {/* Why Choose Us Section */}
      <div className="why-us">
        <h2>Why Choose TLC Tree Care?</h2>
        <div className="why-us-grid">
          <div className="why-card">
            <h3>🌳 Experienced</h3>
            <p>Years of professional tree care experience you can rely on.</p>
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
            <p>Licensed and insured for your peace of mind.</p>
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