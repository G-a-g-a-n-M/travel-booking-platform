import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addBooking, setLoading, setError } from '../store';
import axios from 'axios';

const useSubmitBooking = () => {
  const dispatch = useDispatch();
  const [success, setSuccess] = useState(false);

  const submitBooking = async (values) => {
    dispatch(setLoading(true));
    try {
      // In a real app, this would be a POST to /bookings
      const response = await axios.post('http://localhost:5000/bookings', {
        ...values,
        id: Date.now(),
        status: 'Pending'
      });
      dispatch(addBooking(response.data));
      setSuccess(true);
      dispatch(setLoading(false));
      return true;
    } catch (err) {
      dispatch(setError('Failed to submit booking.'));
      dispatch(setLoading(false));
      return false;
    }
  };

  return { submitBooking, success };
};

export default useSubmitBooking;
