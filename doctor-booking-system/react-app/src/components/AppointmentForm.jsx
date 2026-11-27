import { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin } from 'lucide-react';
import TimeSlotSelector from './TimeSlotSelector';
import { fetchAvailableSlots } from '../services/apiService';
import { formatReadableDate, getUpcomingDates } from '../utils/dateUtils';
import { formatINR } from '../utils/currencyUtils';
import { validateAppointmentForm } from '../utils/validators';
import { inlineStyles, theme } from '../styles/theme';

/**
 * AppointmentForm Component
 * Controlled form with two-column booking layout:
 * Left: patient information, physician/date selectors, and live TimeSlotSelector.
 * Right: live visit reservation summary and consultation fee breakdown.
 */
export default function AppointmentForm({
  doctors,
  initialDoctorId = '',
  initialDate = '',
  initialSlot = '',
  onSubmitBooking,
}) {
  const upcomingDates = getUpcomingDates(5);

  const [formState, setFormState] = useState({
    patientName: '',
    patientEmail: '',
    patientPhone: '',
    doctorId: initialDoctorId || (doctors[0]?.id ?? ''),
    date: initialDate || upcomingDates[0]?.iso || '',
    timeSlot: initialSlot || '',
    reason: '',
  });

  const [slots, setSlots] = useState([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  // Sync URL query params if user navigates directly between doctors while form is mounted
  useEffect(() => {
    setFormState((prev) => ({
      ...prev,
      doctorId: initialDoctorId || prev.doctorId || (doctors[0]?.id ?? ''),
      date: initialDate || prev.date || (upcomingDates[0]?.iso ?? ''),
      timeSlot: initialSlot !== undefined && initialSlot !== '' ? initialSlot : prev.timeSlot,
    }));
  }, [initialDoctorId, initialDate, initialSlot, doctors]);

  // Reset image error state when physician changes
  useEffect(() => {
    setImgFailed(false);
  }, [formState.doctorId]);

  // Fetch live available slots whenever selected doctor or date changes
  useEffect(() => {
    let active = true;
    async function loadSlots() {
      if (!formState.doctorId || !formState.date) {
        setSlots([]);
        return;
      }
      setSlotsLoading(true);
      try {
        const result = await fetchAvailableSlots(formState.doctorId, formState.date);
        if (active) {
          setSlots(result);
          setFormState((prev) => {
            const matched = result.find((s) => s.time === prev.timeSlot);
            if (matched && matched.isBooked) {
              return { ...prev, timeSlot: '' };
            }
            return prev;
          });
        }
      } catch {
        if (active) setSlots([]);
      } finally {
        if (active) setSlotsLoading(false);
      }
    }
    loadSlots();
    return () => {
      active = false;
    };
  }, [formState.doctorId, formState.date]);

  const handleFieldChange = (field, value) => {
    setFormState((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'doctorId' || field === 'date') {
        next.timeSlot = '';
      }
      return next;
    });
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (submitError) setSubmitError('');
  };

  const selectedDoctor = doctors.find((d) => d.id === formState.doctorId);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const errors = validateAppointmentForm(formState);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    setSubmitError('');

    try {
      await onSubmitBooking(formState);
      setFormState((prev) => ({
        ...prev,
        patientName: '',
        patientEmail: '',
        patientPhone: '',
        timeSlot: '',
        reason: '',
      }));
      const refreshed = await fetchAvailableSlots(formState.doctorId, formState.date);
      setSlots(refreshed);
    } catch (err) {
      setSubmitError(err.message || 'Could not complete appointment booking.');
      const refreshed = await fetchAvailableSlots(formState.doctorId, formState.date);
      setSlots(refreshed);
    } finally {
      setSubmitting(false);
    }
  };

  const consultationFee = selectedDoctor ? Number(selectedDoctor.consultationFee) : 0;

  return (
    <div className="cb-booking-grid">
      <form onSubmit={handleSubmit} noValidate style={inlineStyles.cardSurface}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '4px' }}>
          Patient & Visit Details
        </h2>
        <p style={{ fontSize: '0.875rem', color: theme.colors.inkMuted, marginBottom: '24px' }}>
          All fields marked with * are required to reserve your clinic time slot.
        </p>

        {submitError && (
          <div className="cb-banner cb-banner-error" role="alert" style={{ marginBottom: '20px' }}>
            <span>{submitError}</span>
          </div>
        )}

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
            gap: '18px',
          }}
        >
          <div className="cb-field-group">
            <label htmlFor="patientName" className="cb-label">
              Patient Full Name *
            </label>
            <input
              id="patientName"
              type="text"
              className={`cb-input ${fieldErrors.patientName ? 'cb-input-error' : ''}`}
              placeholder="e.g., Jordan Ellis"
              value={formState.patientName}
              onChange={(e) => handleFieldChange('patientName', e.target.value)}
              aria-invalid={Boolean(fieldErrors.patientName)}
            />
            {fieldErrors.patientName && (
              <span className="cb-error-text">{fieldErrors.patientName}</span>
            )}
          </div>

          <div className="cb-field-group">
            <label htmlFor="patientEmail" className="cb-label">
              Email Address *
            </label>
            <input
              id="patientEmail"
              type="email"
              className={`cb-input ${fieldErrors.patientEmail ? 'cb-input-error' : ''}`}
              placeholder="e.g., jordan@example.com"
              value={formState.patientEmail}
              onChange={(e) => handleFieldChange('patientEmail', e.target.value)}
              aria-invalid={Boolean(fieldErrors.patientEmail)}
            />
            {fieldErrors.patientEmail && (
              <span className="cb-error-text">{fieldErrors.patientEmail}</span>
            )}
          </div>

          <div className="cb-field-group">
            <label htmlFor="patientPhone" className="cb-label">
              Phone Number *
            </label>
            <input
              id="patientPhone"
              type="tel"
              className={`cb-input ${fieldErrors.patientPhone ? 'cb-input-error' : ''}`}
              placeholder="e.g., +91 98201 44321"
              value={formState.patientPhone}
              onChange={(e) => handleFieldChange('patientPhone', e.target.value)}
              aria-invalid={Boolean(fieldErrors.patientPhone)}
            />
            {fieldErrors.patientPhone && (
              <span className="cb-error-text">{fieldErrors.patientPhone}</span>
            )}
          </div>

          <div className="cb-field-group">
            <label htmlFor="doctorSelect" className="cb-label">
              Select Physician *
            </label>
            <select
              id="doctorSelect"
              className={`cb-select ${fieldErrors.doctorId ? 'cb-input-error' : ''}`}
              value={formState.doctorId}
              onChange={(e) => handleFieldChange('doctorId', e.target.value)}
            >
              {doctors.map((doc) => (
                <option key={doc.id} value={doc.id}>
                  {doc.name} — {doc.specialization} ({formatINR(doc.consultationFee)})
                </option>
              ))}
            </select>
            {fieldErrors.doctorId && (
              <span className="cb-error-text">{fieldErrors.doctorId}</span>
            )}
          </div>

          <div className="cb-field-group">
            <label htmlFor="appointmentDate" className="cb-label">
              Appointment Date *
            </label>
            <select
              id="appointmentDate"
              className={`cb-select ${fieldErrors.date ? 'cb-input-error' : ''}`}
              value={formState.date}
              onChange={(e) => handleFieldChange('date', e.target.value)}
            >
              {upcomingDates.map((d) => (
                <option key={d.iso} value={d.iso}>
                  {d.label} ({d.iso})
                </option>
              ))}
            </select>
            {fieldErrors.date && <span className="cb-error-text">{fieldErrors.date}</span>}
          </div>

          <div className="cb-field-group">
            <label htmlFor="visitReason" className="cb-label">
              Reason for Visit (Optional)
            </label>
            <input
              id="visitReason"
              type="text"
              className="cb-input"
              placeholder="e.g., Follow-up checkup or consultation"
              value={formState.reason}
              onChange={(e) => handleFieldChange('reason', e.target.value)}
            />
          </div>
        </div>

        <div style={{ marginTop: '24px' }}>
          <p className="cb-label" style={{ marginBottom: '10px' }}>
            Select Available Time Slot *
          </p>
          <TimeSlotSelector
            slots={slots}
            loading={slotsLoading}
            selectedSlot={formState.timeSlot}
            onSelectSlot={(slot) => handleFieldChange('timeSlot', slot)}
          />
          {fieldErrors.timeSlot && (
            <p className="cb-error-text" style={{ marginTop: '8px' }}>
              {fieldErrors.timeSlot}
            </p>
          )}
        </div>

        <div
          style={{
            marginTop: '28px',
            paddingTop: '20px',
            borderTop: `1px solid ${theme.colors.border}`,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <div>
            <span style={{ fontSize: '0.8125rem', color: theme.colors.inkMuted }}>
              Estimated Consultation Fee
            </span>
            <p
              style={{
                ...inlineStyles.monoMetric,
                fontSize: '1.125rem',
                fontWeight: 700,
                color: theme.colors.ink,
              }}
            >
              {selectedDoctor ? formatINR(consultationFee) : '--'}
            </p>
          </div>

          <button type="submit" className="cb-btn cb-btn-primary" disabled={submitting}>
            {submitting ? 'Confirming Reservation...' : 'Confirm Appointment'}
          </button>
        </div>
      </form>

      {/* Live Reservation Summary Sidebar */}
      <aside className="cb-sticky-aside" style={inlineStyles.cardSurface}>
        <p style={inlineStyles.sectionEyebrow}>Reservation Summary</p>
        <h3 style={{ fontSize: '1.125rem', fontWeight: 700 }}>Visit Overview</h3>

        {selectedDoctor ? (
          <div style={{ marginTop: '18px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                paddingBottom: '16px',
                borderBottom: `1px solid ${theme.colors.border}`,
              }}
            >
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  border: `1px solid ${theme.colors.border}`,
                  backgroundColor: theme.colors.surfaceBlue,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {selectedDoctor.image && !imgFailed ? (
                  <img
                    src={selectedDoctor.image}
                    alt={selectedDoctor.name}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center top',
                      display: 'block',
                    }}
                  />
                ) : (
                  <span
                    style={{
                      fontFamily: theme.fonts.display,
                      fontWeight: 700,
                      color: theme.colors.primary,
                    }}
                  >
                    {selectedDoctor.initials}
                  </span>
                )}
              </div>
              <div>
                <p style={{ fontWeight: 700, color: theme.colors.ink }}>{selectedDoctor.name}</p>
                <p style={{ fontSize: '0.875rem', color: theme.colors.primary, fontWeight: 600 }}>
                  {selectedDoctor.specialization}
                </p>
              </div>
            </div>

            <div
              style={{
                marginTop: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                fontSize: '0.875rem',
                color: theme.colors.inkSecondary,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Calendar size={15} color={theme.colors.primary} aria-hidden="true" />
                <span>{formState.date ? formatReadableDate(formState.date) : 'No date selected'}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Clock size={15} color={theme.colors.primary} aria-hidden="true" />
                <span className="cb-tabular">
                  {formState.timeSlot || 'Select a time slot'}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MapPin size={15} color={theme.colors.primary} aria-hidden="true" />
                <span>{selectedDoctor.clinicLocation}</span>
              </div>
            </div>

            <div
              style={{
                marginTop: '20px',
                padding: '16px',
                borderRadius: '12px',
                backgroundColor: theme.colors.surfaceBlue,
                border: `1px solid ${theme.colors.borderBlue}`,
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                fontSize: '0.875rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: theme.colors.inkSecondary }}>Consultation Fee</span>
                <span style={inlineStyles.monoMetric}>{formatINR(consultationFee)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: theme.colors.inkSecondary }}>Facility & Booking Fee</span>
                <span style={inlineStyles.monoMetric}>₹0</span>
              </div>
              <div
                style={{
                  marginTop: '4px',
                  paddingTop: '8px',
                  borderTop: `1px solid ${theme.colors.borderBlue}`,
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontWeight: 700,
                  color: theme.colors.ink,
                }}
              >
                <span>Total Estimated Due</span>
                <span style={{ ...inlineStyles.monoMetric, color: theme.colors.primaryDark }}>
                  {formatINR(consultationFee)}
                </span>
              </div>
            </div>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
