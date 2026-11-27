import styles from './TimeSlotSelector.module.css';

/**
 * TimeSlotSelector Component
 * Demonstrates CSS Modules + prop-driven slot availability rendering.
 * Prevents selection of already-occupied slots.
 */
export default function TimeSlotSelector({
  slots = [],
  selectedSlot,
  onSelectSlot,
  loading = false,
}) {
  if (loading) {
    return (
      <div className={styles.grid} aria-busy="true" aria-label="Loading time slots">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="cb-skeleton" style={{ height: '46px' }} />
        ))}
      </div>
    );
  }

  if (!slots || slots.length === 0) {
    return (
      <p style={{ color: '#64748B', fontSize: '0.875rem' }}>
        Select a physician and date to view open clinic time slots.
      </p>
    );
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.grid} role="radiogroup" aria-label="Available appointment time slots">
        {slots.map((slot) => {
          const isSelected = selectedSlot === slot.time;
          const buttonClass = [
            styles.slotBtn,
            isSelected ? styles.slotSelected : '',
            slot.isBooked ? styles.slotBooked : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <button
              key={slot.time}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={slot.isBooked}
              onClick={() => onSelectSlot(slot.time)}
              className={buttonClass}
            >
              <span>{slot.time}</span>
              <span className={styles.slotStatus}>
                {slot.isBooked ? 'Occupied' : isSelected ? 'Selected' : 'Available'}
              </span>
            </button>
          );
        })}
      </div>

      <div className={styles.legend}>
        <span>Available slots can be reserved immediately</span>
        <span aria-hidden="true">·</span>
        <span>Occupied slots are already booked</span>
      </div>
    </div>
  );
}
