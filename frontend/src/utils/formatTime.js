const timeFormat = new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit' });

export function formatTime(timestamp) {
  return timeFormat.format(timestamp);
}
