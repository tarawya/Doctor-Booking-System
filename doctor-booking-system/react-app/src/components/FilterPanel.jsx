import { DEPARTMENTS } from '../services/apiService';
import { theme } from '../styles/theme';

/**
 * FilterPanel Component
 * Interactive segmented filter bar for filtering physicians by medical department.
 */
export default function FilterPanel({ selectedDepartment, onSelectDepartment }) {
  return (
    <div
      role="group"
      aria-label="Filter doctors by department"
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px',
      }}
    >
      {DEPARTMENTS.map((dept) => {
        const isActive = selectedDepartment === dept;
        return (
          <button
            key={dept}
            type="button"
            onClick={() => onSelectDepartment(dept)}
            aria-pressed={isActive}
            style={{
              minHeight: '40px',
              padding: '8px 16px',
              borderRadius: '10px',
              border: `1px solid ${isActive ? theme.colors.primary : theme.colors.border}`,
              backgroundColor: isActive ? theme.colors.primary : theme.colors.canvas,
              color: isActive ? '#FFFFFF' : theme.colors.inkSecondary,
              fontSize: '0.875rem',
              fontWeight: isActive ? 600 : 500,
              whiteSpace: 'nowrap',
              flexShrink: 0,
              cursor: 'pointer',
              transition: 'background-color 150ms ease, border-color 150ms ease, color 150ms ease',
            }}
          >
            {dept}
          </button>
        );
      })}
    </div>
  );
}
