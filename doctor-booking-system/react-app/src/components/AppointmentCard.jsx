import { useState } from 'react';
import { Calendar, Clock, MapPin, CheckCircle2, XCircle } from 'lucide-react';
import { fetchAvailableSlots } from '../services/apiService';
import { formatReadableDate, getUpcomingDates } from '../utils/dateUtils';
import { formatINR } from '../utils/currencyUtils';
import { theme, inlineStyles } from '../styles/theme';

/**
 * AppointmentCard Component
 * Displays booked appointment summary, status icon + text label,
 * dynamic reschedule controls, and cancel action.
 */
export default function AppointmentCard({ appointment, onCancel, onReschedule }) {
  const [busy, setBusy] = useState(false);
  const [editing, setEditing] = useState(false);
  const [nextDate, setNextDate] = useState(appointment.date);
  const [nextSlots, setNextSlots] = useState([]);
  const [nextTimeSlot, setNextTimeSlot] = useState(appointment.timeSlot);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [updateError, setUpdateError] = useState('');

  const upcomingDates = getUpcomingDates(5);
  const isCancelled = appointment.status === 'Cancelled';

  const handleOpenReschedule = async () => {
    const currentDate = appointment.date;
    setNextDate(currentDate);
    setNextTimeSlot(appointment.timeSlot);
    setEditing(true);
    setUpdateError('');
    setSlotsLoading(true);
    try {
      const slots = await fetchAvailableSlots(appointment.doctorId, currentDate);
      setNextSlots(slots);
    } catch {
      setNextSlots([]);
    } finally {
      setSlotsLoading(false);
    }
  };

  const handleDateChange = async (dateVal) => {
    setNextDate(dateVal);
    setNextTimeSlot('');
    setSlotsLoading(true);
    try {
      const slots = await fetchAvailableSlots(appointment.doctorId, dateVal);
      setNextSlots(slots);
    } catch {
      setNextSlots([]);
    } finally {
      setSlotsLoading(false);
    }
  };

  const handleSaveReschedule = async () => {
    if (!nextDate || !nextTimeSlot) {
      setUpdateError('Please select a new date and available time slot.');
      return;
    }
    setBusy(true);
    setUpdateError('');
    try {
      await onReschedule(appointment.id, nextDate, nextTimeSlot);
      setEditing(false);
    } catch (err) {
      setUpdateError(err.message || 'Unable to update appointment.');
    } finally {
      setBusy(false);
    }
  };

  const handleCancelClick = async () => {
    setBusy(true);
    try {
      await onCancel(appointment.id);
    } finally {
      setBusy(false);
    }
  };

  return (
    <article
      style={{
        ...inlineStyles.cardSurface,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '16px',
        opacity: isCancelled ? 0.78 : 1,
      }}
    >
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <div>
            <p
              style={{
                ...inlineStyles.monoMetric,
                fontSize: '0.75rem',
                color: theme.colors.inkMuted,
              }}
            >
              Booking {appointment.id}
            </p>
            <h3 style={{ fontSize: '1.0625rem', fontWeight: 700, marginTop: '2px' }}>
              {appointment.doctorName}
            </h3>
            <p style={{ fontSize: '0.875rem', color: theme.colors.primary, fontWeight: 600 }}>
              {appointment.specialization}
            </p>
          </div>

          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              fontSize: '0.8125rem',
              fontWeight: 600,
              color: isCancelled ? theme.colors.dangerText : theme.colors.successText,
              whiteSpace: 'nowrap',
            }}
          >
            {isCancelled ? (
              <XCircle size={15} aria-hidden="true" />
            ) : (
              <CheckCircle2 size={15} aria-hidden="true" />
            )}
            {appointment.status}
          </span>
        </div>

        <div className="cb-apt-meta-grid">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Calendar size={15} color={theme.colors.primary} aria-hidden="true" />
            <span>{formatReadableDate(appointment.date)}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Clock size={15} color={theme.colors.primary} aria-hidden="true" />
            <span className="cb-tabular">{appointment.timeSlot}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MapPin size={15} color={theme.colors.primary} aria-hidden="true" />
            <span>{appointment.clinicLocation}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>
              Patient: <strong style={{ color: theme.colors.ink }}>{appointment.patientName}</strong> ·{' '}
              <span className="cb-tabular">{formatINR(appointment.consultationFee)}</span>
            </span>
          </div>
        </div>

        {editing && !isCancelled && (
          <div
            style={{
              marginTop: '14px',
              padding: '14px',
              borderRadius: '10px',
              backgroundColor: theme.colors.surfaceBlue,
              border: `1px solid ${theme.colors.borderBlue}`,
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <p style={{ fontSize: '0.8125rem', fontWeight: 700, color: theme.colors.ink }}>
              Reschedule Visit
            </p>
            <select
              aria-label="New appointment date"
              className="cb-select"
              value={nextDate}
              onChange={(e) => handleDateChange(e.target.value)}
            >
              {upcomingDates.map((d) => (
                <option key={d.iso} value={d.iso}>
                  {d.label} ({d.iso})
                </option>
              ))}
            </select>
            <select
              aria-label="New appointment time slot"
              className="cb-select"
              value={nextTimeSlot}
              disabled={slotsLoading}
              onChange={(e) => setNextTimeSlot(e.target.value)}
            >
              <option value="">
                {slotsLoading ? 'Loading open slots...' : 'Select available time...'}
              </option>
              {nextSlots
                .filter((s) => !s.isBooked || (nextDate === appointment.date && s.time === appointment.timeSlot))
                .map((s) => (
                  <option key={s.time} value={s.time}>
                    {s.time}
                  </option>
                ))}
            </select>
            {updateError && <span className="cb-error-text">{updateError}</span>}
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                className="cb-btn cb-btn-primary"
                onClick={handleSaveReschedule}
                disabled={busy}
              >
                {busy ? 'Saving...' : 'Save Changes'}
              </button>
              <button
                type="button"
                className="cb-btn cb-btn-secondary"
                onClick={() => setEditing(false)}
                disabled={busy}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>

      {!isCancelled && !editing && (
        <div
          style={{
            paddingTop: '12px',
            borderTop: `1px solid ${theme.colors.border}`,
            display: 'flex',
            flexWrap: 'wrap',
            gap: '10px',
            justifyContent: 'flex-end',
          }}
        >
          {onReschedule && (
            <button
              type="button"
              className="cb-btn cb-btn-secondary"
              onClick={handleOpenReschedule}
              disabled={busy}
            >
              Reschedule
            </button>
          )}
          <button
            type="button"
            className="cb-btn cb-btn-danger-outline"
            onClick={handleCancelClick}
            disabled={busy}
          >
            {busy ? 'Cancelling...' : 'Cancel Appointment'}
          </button>
        </div>
      )}
    </article>
  );
}
