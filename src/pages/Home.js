import React, { useState } from 'react';
import DestinationCard from '../components/DestinationCard';

const Home = () => {
  const [wishlist, setWishlist] = useState([]);

  const featuredDestinations = [
    {
      id: 1,
      title: "Maldives Paradise",
      description: "Crystal clear waters and luxury overwater villas.",
      price: 1200,
      image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 2,
      title: "Swiss Alps Adventure",
      description: "Experience the majestic mountains and ski resorts.",
      price: 1500,
      image: "https://images.unsplash.com/photo-1531310197839-ccf54634509e?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 3,
      title: "Bali Cultural Tour",
      description: "Explore ancient temples and lush rice terraces.",
      price: 800,
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=400&q=80",
    }
  ];

  const handleAddToWishlist = (id) => {
    if (!wishlist.includes(id)) {
      setWishlist([...wishlist, id]);
      alert(`Destination ${id} added to wishlist!`);
    } else {
      alert("Already in wishlist!");
    }
  };

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold">Explore the World</h1>
        <p className="lead text-muted">Discover breathtaking destinations and create unforgettable memories.</p>
      </div>

      <div className="row g-4">
        {featuredDestinations.map(dest => (
          <div key={dest.id} className="col-md-4">
            <DestinationCard 
              destination={dest} 
              onAddToWishlist={handleAddToWishlist} 
            />
          </div>
        ))}
      </div>

      {wishlist.length > 0 && (
        <div className="mt-5 p-4 bg-light rounded shadow-sm">
          <h4 className="fw-bold">Your Wishlist Items: {wishlist.length}</h4>
          <p className="text-muted">Start planning your dream trip today.</p>
        </div>
      )}
    </div>
  );
};

export default Home;
