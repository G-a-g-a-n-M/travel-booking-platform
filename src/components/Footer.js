import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-4 mt-auto">
      <div className="container text-center">
        <p className="mb-0">&copy; {new Date().getFullYear()} Travel Mania Platform. All rights reserved.</p>
        <small className="text-muted">Built with React and Bootstrap</small>
      </div>
    </footer>
  );
};

export default Footer;
