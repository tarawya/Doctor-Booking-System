/**
 * Date Utility Helpers
 * Generates upcoming clinical booking dates dynamically relative to today
 * so appointment calendars remain valid across sessions.
 */

export function getUpcomingDates(daysCount = 5) {
  const dates = [];
  const baseDate = new Date();

  for (let offset = 1; offset <= daysCount; offset += 1) {
    const d = new Date(baseDate);
    d.setDate(baseDate.getDate() + offset);

    // Skip Sundays for standard outpatient clinic schedule
    if (d.getDay() === 0) {
      continue;
    }

    const iso = toIsoDateString(d);
    const label = d.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });

    dates.push({
      iso,
      label,
      weekday: d.toLocaleDateString('en-US', { weekday: 'long' }),
    });
  }

  // Ensure at least daysCount options if a Sunday was skipped
  let extraOffset = daysCount + 1;
  while (dates.length < daysCount) {
    const d = new Date(baseDate);
    d.setDate(baseDate.getDate() + extraOffset);
    extraOffset += 1;
    if (d.getDay() === 0) continue;

    dates.push({
      iso: toIsoDateString(d),
      label: d.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      }),
      weekday: d.toLocaleDateString('en-US', { weekday: 'long' }),
    });
  }

  return dates;
}

export function toIsoDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatReadableDate(isoDate) {
  if (!isoDate) return '';
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const dateObj = new Date(year, month - 1, day);
  return dateObj.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
