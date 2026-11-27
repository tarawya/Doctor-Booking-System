import { useState, useEffect, useCallback } from 'react';
import {
  fetchAppointments,
  createAppointment,
  cancelAppointment,
  rescheduleAppointment,
} from '../services/apiService';

/**
 * Custom React Hook: useAppointments
 * Encapsulates CRUD operations and localStorage synchronization for patient bookings.
 */
export function useAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadAppointments = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchAppointments();
      setAppointments(data);
    } catch (err) {
      setError(err.message || 'Unable to fetch appointments.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAppointments();
  }, [loadAppointments]);

  const bookAppointment = async (payload) => {
    const created = await createAppointment(payload);
    setAppointments((prev) => [created, ...prev]);
    return created;
  };

  const cancelBooking = async (appointmentId) => {
    const updated = await cancelAppointment(appointmentId);
    setAppointments((prev) =>
      prev.map((item) => (item.id === appointmentId ? updated : item))
    );
    return updated;
  };

  const rescheduleBooking = async (appointmentId, newDate, newTimeSlot) => {
    const updated = await rescheduleAppointment(appointmentId, newDate, newTimeSlot);
    setAppointments((prev) =>
      prev.map((item) => (item.id === appointmentId ? updated : item))
    );
    return updated;
  };

  return {
    appointments,
    loading,
    error,
    reload: loadAppointments,
    bookAppointment,
    cancelBooking,
    rescheduleBooking,
  };
}
