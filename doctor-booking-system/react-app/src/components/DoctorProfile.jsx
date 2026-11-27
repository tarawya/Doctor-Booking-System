import { useState } from 'react';
import { Star, MapPin, GraduationCap, Clock } from 'lucide-react';
import TimeSlotSelector from './TimeSlotSelector';
import { formatINR } from '../utils/currencyUtils';
import { theme, inlineStyles } from '../styles/theme';

/**
 * DoctorProfile Component
 * Displays full physician credentials, education, experience, consultation fee,
 * and interactive date & time slot selection before navigating to booking.
 */
export default function DoctorProfile({
  doctor,
  selectedDate,
  onSelectDate,
  slots,
  slotsLoading,
  selectedSlot,
  onSelectSlot,
  onProceedToBook,
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!doctor) return null;

  const showImage = Boolean(doctor.image) && !imgFailed;

  return (
    <div className="cb-two-col-detail">
      {/* Left column: Physician biography and academic background */}
      <section style={inlineStyles.cardSurface}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '24px',
            alignItems: 'center',
            paddingBottom: '24px',
            borderBottom: `1px solid ${theme.colors.border}`,
          }}
        >
          <div
            style={{
              width: '112px',
              height: '112px',
              borderRadius: '14px',
              overflow: 'hidden',
              border: `1px solid ${theme.colors.border}`,
              backgroundColor: theme.colors.surfaceBlue,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            {showImage ? (
              <img
                src={doctor.image}
                alt={`${doctor.name}, ${doctor.specialization}`}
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
                  fontSize: '1.75rem',
                  fontWeight: 700,
                  color: theme.colors.primary,
                }}
              >
                {doctor.initials}
              </span>
            )}
          </div>

          <div style={{ flex: 1, minWidth: '220px' }}>
            <p style={inlineStyles.sectionEyebrow}>{doctor.department} Department</p>
            <h1 className="cb-page-title">{doctor.name}</h1>
            <p style={{ color: theme.colors.inkSecondary, marginTop: '4px', fontSize: '0.9375rem' }}>
              {doctor.credentials} · {doctor.experienceYears} years clinical experience
            </p>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '14px',
                marginTop: '12px',
                fontSize: '0.875rem',
                color: theme.colors.inkSecondary,
              }}
            >
              <span
                className="cb-tabular"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontWeight: 600 }}
              >
                <Star size={15} fill="#0284C7" color="#0284C7" aria-hidden="true" />
                {doctor.rating.toFixed(1)} ({doctor.reviewCount} patient reviews)
              </span>
              <span aria-hidden="true">·</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <MapPin size={15} color="#0284C7" aria-hidden="true" />
                {doctor.clinicLocation}
              </span>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <h2 style={{ fontSize: '1.0625rem', fontWeight: 700 }}>Clinical Overview</h2>
            <p style={{ color: theme.colors.inkSecondary, marginTop: '8px', lineHeight: 1.65 }}>
              {doctor.bio}
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '16px',
              paddingTop: '16px',
              borderTop: `1px solid ${theme.colors.border}`,
            }}
          >
            <div>
              <p
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  color: theme.colors.inkMuted,
                }}
              >
                <GraduationCap size={15} color={theme.colors.primary} aria-hidden="true" />
                Medical Education
              </p>
              <p style={{ marginTop: '6px', fontWeight: 600, color: theme.colors.ink }}>
                {doctor.education}
              </p>
              <p style={{ marginTop: '2px', fontSize: '0.875rem', color: theme.colors.inkSecondary }}>
                Residency: {doctor.residency}
              </p>
            </div>

            <div>
              <p
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  color: theme.colors.inkMuted,
                }}
              >
                <Clock size={15} color={theme.colors.primary} aria-hidden="true" />
                Languages & Consultation
              </p>
              <p style={{ marginTop: '6px', fontWeight: 600, color: theme.colors.ink }}>
                {doctor.languages.join(', ')}
              </p>
              <p
                className="cb-tabular"
                style={{ marginTop: '2px', fontSize: '0.875rem', color: theme.colors.inkSecondary }}
              >
                Standard Visit Fee: {formatINR(doctor.consultationFee)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Right column: Interactive appointment date & slot picker */}
      <aside className="cb-sticky-aside" style={inlineStyles.cardSurface}>
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            paddingBottom: '16px',
            borderBottom: `1px solid ${theme.colors.border}`,
          }}
        >
          <div>
            <h2 style={{ fontSize: '1.125rem', fontWeight: 700 }}>Schedule Availability</h2>
            <p style={{ fontSize: '0.8125rem', color: theme.colors.inkMuted, marginTop: '2px' }}>
              Select a date and open time slot
            </p>
          </div>
          <span
            style={{
              ...inlineStyles.monoMetric,
              fontSize: '1.125rem',
              fontWeight: 700,
              color: theme.colors.primary,
            }}
          >
            {formatINR(doctor.consultationFee)}
          </span>
        </div>

        <div style={{ marginTop: '18px' }}>
          <p className="cb-label" style={{ marginBottom: '8px' }}>
            1. Choose Date
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {doctor.availableDates.map((dateObj) => {
              const active = selectedDate === dateObj.iso;
              return (
                <button
                  key={dateObj.iso}
                  type="button"
                  onClick={() => onSelectDate(dateObj.iso)}
                  aria-pressed={active}
                  style={{
                    minHeight: '40px',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: `1px solid ${active ? theme.colors.primary : theme.colors.border}`,
                    backgroundColor: active ? theme.colors.surfaceBlue : '#FFFFFF',
                    color: active ? theme.colors.primaryDark : theme.colors.inkSecondary,
                    fontSize: '0.8125rem',
                    fontWeight: active ? 700 : 500,
                    cursor: 'pointer',
                  }}
                >
                  {dateObj.label}
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ marginTop: '20px' }}>
          <p className="cb-label" style={{ marginBottom: '8px' }}>
            2. Choose Time Slot
          </p>
          <TimeSlotSelector
            slots={slots}
            loading={slotsLoading}
            selectedSlot={selectedSlot}
            onSelectSlot={onSelectSlot}
          />
        </div>

        <button
          type="button"
          className="cb-btn cb-btn-primary"
          style={{ width: '100%', marginTop: '22px' }}
          disabled={!selectedDate || !selectedSlot}
          onClick={onProceedToBook}
        >
          {selectedSlot
            ? `Continue with ${selectedSlot}`
            : 'Select a Time Slot to Book'}
        </button>
      </aside>
    </div>
  );
}
