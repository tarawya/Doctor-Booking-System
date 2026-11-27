import { useEffect } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { formatReadableDate } from '../utils/dateUtils';
import { formatINR } from '../utils/currencyUtils';
import { theme, inlineStyles } from '../styles/theme';

/**
 * ConfirmationModal Component
 * Accessible modal displaying newly confirmed appointment summary.
 */
export default function ConfirmationModal({ appointment, onClose, onViewAppointments }) {
  useEffect(() => {
    if (!appointment) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [appointment, onClose]);

  if (!appointment) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirmation-modal-title"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        backgroundColor: 'rgba(15, 23, 42, 0.5)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
    >
      <div
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '16px',
          border: `1px solid ${theme.colors.border}`,
          boxShadow: '0 20px 44px rgba(15, 23, 42, 0.16)',
          maxWidth: '480px',
          width: '100%',
          padding: '28px',
          position: 'relative',
        }}
      >
        <button
          type="button"
          aria-label="Close confirmation dialog"
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            width: '36px',
            height: '36px',
            borderRadius: '8px',
            border: `1px solid ${theme.colors.border}`,
            backgroundColor: '#FFFFFF',
            color: theme.colors.inkSecondary,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={18} />
        </button>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 14px',
            borderRadius: '10px',
            backgroundColor: theme.colors.successBg,
            color: theme.colors.successText,
          }}
        >
          <CheckCircle2 size={20} aria-hidden="true" />
          <span style={{ fontWeight: 700, fontSize: '0.875rem' }}>Appointment Confirmed</span>
        </div>

        <h2
          id="confirmation-modal-title"
          style={{ fontSize: '1.375rem', fontWeight: 700, marginTop: '14px' }}
        >
          Your visit is scheduled
        </h2>
        <p style={{ color: theme.colors.inkSecondary, fontSize: '0.9375rem', marginTop: '6px' }}>
          Confirmation reference{' '}
          <strong style={inlineStyles.monoMetric}>{appointment.id}</strong> has been saved to
          your appointments.
        </p>

        <div
          style={{
            marginTop: '20px',
            backgroundColor: theme.colors.surfaceBlue,
            border: `1px solid ${theme.colors.borderBlue}`,
            borderRadius: '14px',
            padding: '18px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            fontSize: '0.875rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
            <span style={{ color: theme.colors.inkMuted }}>Physician</span>
            <strong style={{ color: theme.colors.ink }}>{appointment.doctorName}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
            <span style={{ color: theme.colors.inkMuted }}>Department</span>
            <span>{appointment.specialization}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
            <span style={{ color: theme.colors.inkMuted }}>Date & Time</span>
            <strong className="cb-tabular">
              {formatReadableDate(appointment.date)} · {appointment.timeSlot}
            </strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
            <span style={{ color: theme.colors.inkMuted }}>Patient</span>
            <span>{appointment.patientName}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
            <span style={{ color: theme.colors.inkMuted }}>Consultation Fee</span>
            <strong style={inlineStyles.monoMetric}>{formatINR(appointment.consultationFee)}</strong>
          </div>
        </div>

        <div
          style={{
            marginTop: '24px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '10px',
            justifyContent: 'flex-end',
          }}
        >
          <button type="button" className="cb-btn cb-btn-secondary" onClick={onClose}>
            Book Another
          </button>
          <button type="button" className="cb-btn cb-btn-primary" onClick={onViewAppointments}>
            View My Appointments
          </button>
        </div>
      </div>
    </div>
  );
}
