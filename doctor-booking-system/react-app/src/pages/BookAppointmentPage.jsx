import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import AppointmentForm from '../components/AppointmentForm';
import ConfirmationModal from '../components/ConfirmationModal';
import { useDoctors } from '../hooks/useDoctors';
import { useAppointments } from '../hooks/useAppointments';
import { inlineStyles, theme } from '../styles/theme';

/**
 * BookAppointmentPage
 * Coordinates AppointmentForm submission with useAppointments hook
 * and displays ConfirmationModal upon successful booking.
 */
export default function BookAppointmentPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialDoctorId = searchParams.get('doctorId') || '';
  const initialDate = searchParams.get('date') || '';
  const initialSlot = searchParams.get('slot') || '';

  const { doctors, loading: doctorsLoading, error: doctorsError, reload } = useDoctors();
  const { bookAppointment } = useAppointments();

  const [confirmedAppointment, setConfirmedAppointment] = useState(null);

  const handleBook = async (payload) => {
    const created = await bookAppointment(payload);
    setConfirmedAppointment(created);
  };

  return (
    <div className="cb-section">
      <div className="cb-container">
        <div style={{ marginBottom: '28px' }}>
          <p style={inlineStyles.sectionEyebrow}>Visit Reservation</p>
          <h1 className="cb-page-title">Book an Appointment</h1>
          <p style={{ color: theme.colors.inkSecondary, marginTop: '6px' }}>
            Enter patient contact information, choose your specialist and preferred time slot,
            and receive instant booking confirmation.
          </p>
        </div>

        {doctorsLoading ? (
          <div className="cb-skeleton" style={{ height: '420px' }} />
        ) : doctorsError ? (
          <div className="cb-banner cb-banner-error" role="alert">
            <span>{doctorsError}</span>
            <button type="button" className="cb-btn cb-btn-secondary" onClick={reload}>
              Retry
            </button>
          </div>
        ) : (
          <AppointmentForm
            doctors={doctors}
            initialDoctorId={initialDoctorId}
            initialDate={initialDate}
            initialSlot={initialSlot}
            onSubmitBooking={handleBook}
          />
        )}

        <ConfirmationModal
          appointment={confirmedAppointment}
          onClose={() => setConfirmedAppointment(null)}
          onViewAppointments={() => {
            setConfirmedAppointment(null);
            navigate('/appointments');
          }}
        />
      </div>
    </div>
  );
}
