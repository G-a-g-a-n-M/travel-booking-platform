import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const Packages = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await axios.get('http://localhost:5000/packages');
        setPackages(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch packages. Make sure json-server is running.');
        setLoading(false);
      }
    };

    fetchPackages();
  }, []);

  if (loading) return (
    <div className="container py-5 text-center">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );

  if (error) return (
    <div className="container py-5">
      <div className="alert alert-danger" role="alert">{error}</div>
    </div>
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="container py-5"
    >
      <h2 className="fw-bold mb-4">Available Travel Packages</h2>
      <div className="row g-4">
        {packages.map(pkg => (
          <div key={pkg.id} className="col-md-6 col-lg-4">
            <div className="card h-100 shadow-sm">
              <img src={pkg.image} className="card-img-top" alt={pkg.title} style={{ height: '220px', objectFit: 'cover' }} />
              <div className="card-body">
                <div className="d-flex justify-content-between">
                   <h5 className="card-title fw-bold">{pkg.title}</h5>
                   <span className="badge bg-info text-dark">{pkg.duration}</span>
                </div>
                <p className="card-text text-muted">{pkg.description}</p>
                <div className="d-flex justify-content-between align-items-center mt-3">
                  <h4 className="text-primary mb-0">${pkg.price}</h4>
                  <button className="btn btn-primary">View Details</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default Packages;
