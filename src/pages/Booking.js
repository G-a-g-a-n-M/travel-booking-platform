import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useSelector } from 'react-redux';
import useSubmitBooking from '../hooks/useSubmitBooking';
import { motion } from 'framer-motion';

const Booking = () => {
  const { submitBooking, success } = useSubmitBooking();
  const { loading, error } = useSelector((state) => state.bookings);

  const formik = useFormik({
    initialValues: {
      fullName: '',
      email: '',
      destination: '',
      travelDate: '',
      guests: 1,
    },
    validationSchema: Yup.object({
      fullName: Yup.string()
        .min(3, 'Must be at least 3 characters')
        .required('Full Name is required'),
      email: Yup.string()
        .email('Invalid email address')
        .required('Email is required'),
      destination: Yup.string()
        .required('Please select a destination'),
      travelDate: Yup.date()
        .min(new Date(), 'Date cannot be in the past')
        .required('Travel Date is required'),
      guests: Yup.number()
        .min(1, 'At least 1 guest required')
        .max(10, 'Maximum 10 guests allowed')
        .required('Number of guests is required'),
    }),
    onSubmit: async (values, { resetForm }) => {
      const result = await submitBooking(values);
      if (result) {
        resetForm();
      }
    },
  });

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="container py-5"
    >
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow border-0">
            <div className="card-header bg-primary text-white text-center py-3">
              <h3 className="mb-0 fw-bold">Book Your Trip</h3>
            </div>
            <div className="card-body p-4">
              {success && (
                <div className="alert alert-success" role="alert">
                  Booking submitted successfully! Our team will contact you soon.
                </div>
              )}
              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              <form onSubmit={formik.handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="fullName" className="form-label">Full Name</label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    className={`form-control ${formik.touched.fullName && formik.errors.fullName ? 'is-invalid' : ''}`}
                    {...formik.getFieldProps('fullName')}
                  />
                  {formik.touched.fullName && formik.errors.fullName ? (
                    <div className="invalid-feedback">{formik.errors.fullName}</div>
                  ) : null}
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className={`form-control ${formik.touched.email && formik.errors.email ? 'is-invalid' : ''}`}
                    {...formik.getFieldProps('email')}
                  />
                  {formik.touched.email && formik.errors.email ? (
                    <div className="invalid-feedback">{formik.errors.email}</div>
                  ) : null}
                </div>

                <div className="mb-3">
                  <label htmlFor="destination" className="form-label">Destination</label>
                  <select
                    id="destination"
                    name="destination"
                    className={`form-select ${formik.touched.destination && formik.errors.destination ? 'is-invalid' : ''}`}
                    {...formik.getFieldProps('destination')}
                  >
                    <option value="">Select a destination</option>
                    <option value="Maldives">Maldives</option>
                    <option value="Swiss Alps">Swiss Alps</option>
                    <option value="Bali">Bali</option>
                  </select>
                  {formik.touched.destination && formik.errors.destination ? (
                    <div className="invalid-feedback">{formik.errors.destination}</div>
                  ) : null}
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="travelDate" className="form-label">Travel Date</label>
                    <input
                      id="travelDate"
                      name="travelDate"
                      type="date"
                      className={`form-control ${formik.touched.travelDate && formik.errors.travelDate ? 'is-invalid' : ''}`}
                      {...formik.getFieldProps('travelDate')}
                    />
                    {formik.touched.travelDate && formik.errors.travelDate ? (
                      <div className="invalid-feedback">{formik.errors.travelDate}</div>
                    ) : null}
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="guests" className="form-label">Guests</label>
                    <input
                      id="guests"
                      name="guests"
                      type="number"
                      className={`form-control ${formik.touched.guests && formik.errors.guests ? 'is-invalid' : ''}`}
                      {...formik.getFieldProps('guests')}
                    />
                    {formik.touched.guests && formik.errors.guests ? (
                      <div className="invalid-feedback">{formik.errors.guests}</div>
                    ) : null}
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary w-100 py-2 fw-bold mt-3"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Submitting...
                    </>
                  ) : 'Confirm Booking'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Booking;
