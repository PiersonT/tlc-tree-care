import { useState } from 'react';

function Booking() {
  const [status, setStatus] = useState('idle');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const response = await fetch('https://formspree.io/f/mnjeykyo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', phone: '', service: '', date: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="booking-page">

      <div className="booking-hero">
        <h1>Book an Appointment</h1>
        <p>Fill out the form below and we'll get back to you within 24 hours to confirm your appointment.</p>
      </div>

      <div className="booking-container">

        <div className="booking-info">
          <h2>Get Your Free Estimate</h2>
          <p>We offer free estimates on all services. No obligation, no pressure — just honest answers about what your property needs.</p>
          <div className="booking-details">
            <div className="booking-detail-item">
              <span className="detail-icon">📞</span>
              <div>
                <h4>Prefer to Call?</h4>
                <a href="tel:6608152851">(660) 815-2851</a>
              </div>
            </div>
            <div className="booking-detail-item">
              <span className="detail-icon">📍</span>
              <div>
                <h4>Service Areas</h4>
                <p>Bevier, Sedalia, Marshall MO and 50-mile radius</p>
              </div>
            </div>
            <div className="booking-detail-item">
              <span className="detail-icon">⏱️</span>
              <div>
                <h4>Response Time</h4>
                <p>We respond to all requests within 24 hours</p>
              </div>
            </div>
            <div className="booking-detail-item">
              <span className="detail-icon">✅</span>
              <div>
                <h4>Fully Insured</h4>
                <p>Licensed and insured for your peace of mind</p>
              </div>
            </div>
          </div>
        </div>

        <div className="booking-form-container">
          {status === 'success' ? (
            <div className="success-message">
              <span>✅</span>
              <h3>Request Sent!</h3>
              <p>Thanks for reaching out. We'll contact you within 24 hours to confirm your appointment.</p>
              <button onClick={() => setStatus('idle')} className="reset-button">Submit Another Request</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="booking-form">
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Smith"
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="(660) 555-0000"
                  required
                />
              </div>

              <div className="form-group">
                <label>Service Needed *</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a service...</option>
                  <option value="Tree Removal">Tree Removal</option>
                  <option value="Tree Trimming & Pruning">Tree Trimming & Pruning</option>
                  <option value="Stump Grinding">Stump Grinding</option>
                  <option value="Storm Damage Cleanup">Storm Damage Cleanup</option>
                  <option value="Lot Clearing">Lot Clearing</option>
                  <option value="Walnut Tree Logging">Walnut Tree Logging</option>
                  <option value="Free Estimate">Free Estimate</option>
                </select>
              </div>

              <div className="form-group">
                <label>Preferred Date *</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Additional Details</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your project, tree size, location on property, any access concerns, etc."
                  rows="4"
                />
              </div>

              {status === 'error' && (
                <p className="error-message">Something went wrong. Please try again or call us directly.</p>
              )}

              <button
                type="submit"
                className="submit-button"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'Sending...' : 'Request Appointment'}
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}

export default Booking;