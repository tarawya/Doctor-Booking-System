import { Search, X } from 'lucide-react';

/**
 * SearchBar Component
 * Controlled input component receiving `value`, `onChange`, and optional `onSubmit` via props.
 */
export default function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search by doctor name or specialization...',
}) {
  const handleFormSubmit = (event) => {
    event.preventDefault();
    if (onSubmit) {
      onSubmit(value);
    }
  };

  return (
    <form
      onSubmit={handleFormSubmit}
      role="search"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        width: '100%',
      }}
    >
      <div style={{ position: 'relative', flex: 1 }}>
        <Search
          size={18}
          color="#64748B"
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '14px',
            top: '50%',
            transform: 'translateY(-50%)',
            pointerEvents: 'none',
          }}
        />
        <input
          type="search"
          aria-label="Search doctors by name or specialization"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="cb-input"
          style={{
            paddingLeft: '42px',
            paddingRight: value ? '38px' : '14px',
          }}
        />
        {value && (
          <button
            type="button"
            aria-label="Clear search query"
            onClick={() => onChange('')}
            style={{
              position: 'absolute',
              right: '8px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '28px',
              height: '28px',
              borderRadius: '6px',
              border: 'none',
              background: '#F1F5F9',
              color: '#475569',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={14} />
          </button>
        )}
      </div>

      {onSubmit && (
        <button type="submit" className="cb-btn cb-btn-primary">
          Search
        </button>
      )}
    </form>
  );
}
