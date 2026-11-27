import DoctorCard from './DoctorCard';
import { inlineStyles } from '../styles/theme';

/**
 * DoctorList Component
 * Renders loading skeletons, error state, empty search state, or the grid of DoctorCard items.
 */
export default function DoctorList({ doctors, loading, error, onRetry, onResetFilters }) {
  if (loading) {
    return (
      <div className="cb-doctors-grid" aria-busy="true" aria-label="Loading physicians">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            style={{
              ...inlineStyles.cardSurface,
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <div className="cb-skeleton" style={{ width: '72px', height: '72px' }} />
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div className="cb-skeleton" style={{ height: '18px', width: '70%' }} />
                <div className="cb-skeleton" style={{ height: '14px', width: '55%' }} />
              </div>
            </div>
            <div className="cb-skeleton" style={{ height: '40px', width: '100%' }} />
            <div className="cb-skeleton" style={{ height: '40px', width: '100%' }} />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="cb-banner cb-banner-error" role="alert">
        <div>
          <strong>Unable to load physicians</strong>
          <p style={{ marginTop: '4px' }}>{error}</p>
        </div>
        {onRetry && (
          <button type="button" className="cb-btn cb-btn-secondary" onClick={onRetry}>
            Retry
          </button>
        )}
      </div>
    );
  }

  if (!doctors || doctors.length === 0) {
    return (
      <div
        style={{
          ...inlineStyles.cardSurface,
          textAlign: 'center',
          padding: '48px 24px',
        }}
      >
        <h3 style={{ fontSize: '1.125rem', fontWeight: 700 }}>No matching physicians found</h3>
        <p style={{ color: '#475569', marginTop: '8px', marginBottom: '20px' }}>
          Try adjusting your search keywords or selecting a different medical department.
        </p>
        {onResetFilters && (
          <button type="button" className="cb-btn cb-btn-primary" onClick={onResetFilters}>
            Reset Search & Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="cb-doctors-grid">
      {doctors.map((doctor) => (
        <DoctorCard key={doctor.id} doctor={doctor} />
      ))}
    </div>
  );
}
