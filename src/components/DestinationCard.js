import React from 'react';
import PropTypes from 'prop-types';

const DestinationCard = ({ destination, onAddToWishlist }) => {
  return (
    <div className="card h-100 shadow-sm border-0">
      <img src={destination.image} className="card-img-top" alt={destination.title} style={{ height: '200px', objectFit: 'cover' }} />
      <div className="card-body">
        <h5 className="card-title fw-bold">{destination.title}</h5>
        <p className="card-text text-muted small">{destination.description}</p>
        <div className="d-flex justify-content-between align-items-center mt-3">
          <span className="text-primary fw-bold">${destination.price}</span>
          <button 
            className="btn btn-outline-danger btn-sm"
            onClick={() => onAddToWishlist(destination.id)}
          >
            Add to Wishlist
          </button>
        </div>
      </div>
    </div>
  );
};

DestinationCard.propTypes = {
  destination: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
  }).isRequired,
  onAddToWishlist: PropTypes.func.isRequired,
};

export default DestinationCard;
