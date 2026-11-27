import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import DoctorList from '../components/DoctorList';
import { useDoctors } from '../hooks/useDoctors';
import { inlineStyles, theme } from '../styles/theme';

/**
 * DoctorsPage
 * Full physician directory with live search and department filtering
 * synchronized with URL query parameters.
 */
export default function DoctorsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialDept = searchParams.get('department') || 'All Departments';
  const initialQuery = searchParams.get('q') || '';

  const {
    doctors,
    searchTerm,
    setSearchTerm,
    department,
    setDepartment,
    loading,
    error,
    reload,
  } = useDoctors(initialDept, initialQuery);

  // Sync URL query params when navigated from HomePage specializations or search
  useEffect(() => {
    const paramDept = searchParams.get('department') || 'All Departments';
    const paramQ = searchParams.get('q') || '';
    setDepartment((prev) => (prev === paramDept ? prev : paramDept));
    setSearchTerm((prev) => (prev === paramQ ? prev : paramQ));
  }, [searchParams, setDepartment, setSearchTerm]);

  const handleDepartmentChange = (nextDept) => {
    setDepartment(nextDept);
    const nextParams = new URLSearchParams(searchParams);
    if (nextDept === 'All Departments') {
      nextParams.delete('department');
    } else {
      nextParams.set('department', nextDept);
    }
    setSearchParams(nextParams);
  };

  const handleSearchChange = (nextVal) => {
    setSearchTerm(nextVal);
    const nextParams = new URLSearchParams(searchParams);
    if (nextVal.trim()) {
      nextParams.set('q', nextVal);
    } else {
      nextParams.delete('q');
    }
    setSearchParams(nextParams);
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setDepartment('All Departments');
    setSearchParams({});
  };

  return (
    <div className="cb-section">
      <div className="cb-container">
        <div style={{ marginBottom: '28px' }}>
          <p style={inlineStyles.sectionEyebrow}>Medical Directory</p>
          <h1 className="cb-page-title">Find a Specialist</h1>
          <p style={{ color: theme.colors.inkSecondary, marginTop: '6px', maxWidth: '60ch' }}>
            Search by physician name or filter by clinical department to view credentials,
            consultation fees, and live appointment openings.
          </p>
        </div>

        <div
          style={{
            ...inlineStyles.cardSurface,
            marginBottom: '28px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <SearchBar value={searchTerm} onChange={handleSearchChange} />
          <FilterPanel
            selectedDepartment={department}
            onSelectDepartment={handleDepartmentChange}
          />
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '18px',
            fontSize: '0.875rem',
            color: theme.colors.inkMuted,
          }}
        >
          <span className="cb-tabular">
            Showing <strong style={{ color: theme.colors.ink }}>{doctors.length}</strong>{' '}
            {doctors.length === 1 ? 'physician' : 'physicians'}
          </span>
          {(searchTerm || department !== 'All Departments') && (
            <button
              type="button"
              onClick={handleResetFilters}
              style={{
                border: 'none',
                background: 'none',
                color: theme.colors.primary,
                fontWeight: 600,
                cursor: 'pointer',
                padding: '4px 0',
              }}
            >
              Clear filters
            </button>
          )}
        </div>

        <DoctorList
          doctors={doctors}
          loading={loading}
          error={error}
          onRetry={reload}
          onResetFilters={handleResetFilters}
        />
      </div>
    </div>
  );
}
