/* Community Centre session times, shared by the server timetable code and the timetable in the browser */

/* "14:00" → "2pm", "14:50" → "2.50pm", "12:00" → "midday" */
export function formatTime(time: string) {
  const [hours, minutes] = time.split(':').map(Number);
  if (hours === 12 && !minutes) return 'midday';
  const hour = hours % 12 || 12;
  return `${hour}${minutes ? `.${String(minutes).padStart(2, '0')}` : ''}${hours < 12 ? 'am' : 'pm'}`;
}

/* "10am to midday", "Midday to 2pm" */
export const formatTimeRange = (start: string, end: string) => {
  const range = `${formatTime(start)} to ${formatTime(end)}`;
  return range[0].toUpperCase() + range.slice(1);
};
