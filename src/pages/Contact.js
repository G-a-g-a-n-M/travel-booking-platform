import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container py-5"
    >
      <div className="row">
        <div className="col-md-6 mb-4">
          <h2 className="fw-bold mb-4">Contact Us</h2>
          <div className="card shadow-sm border-0 p-4">
            {submitted && (
              <div className="alert alert-success">
                Thank you for your message! We will get back to you soon.
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input type="text" className="form-control" required />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" required />
              </div>
              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea className="form-control" rows="4" required></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-100">Send Message</button>
            </form>
          </div>
        </div>
        <div className="col-md-6">
          <h2 className="fw-bold mb-4">Our Offices</h2>
          <div className="card shadow-sm border-0 p-4 mb-3">
            <h5 className="fw-bold">Headquarters</h5>
            <p className="text-muted mb-1">123 Travel Lane, Adventure City</p>
            <p className="text-muted mb-1">Email: info@travelmania.com</p>
            <p className="text-muted">Phone: +1 (555) 123-4567</p>
          </div>
          <div className="card shadow-sm border-0 p-4">
            <h5 className="fw-bold">Regional Office - Maldives</h5>
            <p className="text-muted mb-1">Ocean View Plaza, Male</p>
            <p className="text-muted mb-1">Email: maldives@travelmania.com</p>
            <p className="text-muted">Phone: +960 123 4567</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;
