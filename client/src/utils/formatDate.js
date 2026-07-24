export function formatDate(dateInput, options = {}) {
  const date = new Date(dateInput);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    ...options,
  });
}

export function formatDateRange(startInput, endInput) {
  const start = new Date(startInput);
  const end = endInput ? new Date(endInput) : null;

  if (!end || start.toDateString() === end.toDateString()) {
    return formatDate(start);
  }

  const sameMonth = start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear();
  const startStr = start.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
  const endStr = sameMonth
    ? end.toLocaleDateString('en-US', { day: 'numeric', year: 'numeric' })
    : end.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  return `${startStr} – ${endStr}`;
}
