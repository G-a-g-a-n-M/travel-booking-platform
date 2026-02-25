import React from 'react';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const { history } = useSelector((state) => state.bookings);

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">Booking Status Dashboard</h2>
      
      {history.length === 0 ? (
        <div className="alert alert-info">No bookings found. Start by booking a trip!</div>
      ) : (
        <div className="table-responsive shadow-sm rounded">
          <table className="table table-hover align-middle mb-0 bg-white">
            <thead className="bg-light">
              <tr>
                <th>Name</th>
                <th>Destination</th>
                <th>Date</th>
                <th>Guests</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {history.map((booking) => (
                <motion.tr 
                  key={booking.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <td>
                    <div className="d-flex align-items-center">
                      <div className="ms-3">
                        <p className="fw-bold mb-1">{booking.fullName}</p>
                        <p className="text-muted mb-0 small">{booking.email}</p>
                      </div>
                    </div>
                  </td>
                  <td>{booking.destination}</td>
                  <td>{booking.travelDate}</td>
                  <td>{booking.guests}</td>
                  <td>
                    <span className={`badge rounded-pill ${
                      booking.status === 'Confirmed' ? 'bg-success' : 'bg-warning text-dark'
                    }`}>
                      {booking.status}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
