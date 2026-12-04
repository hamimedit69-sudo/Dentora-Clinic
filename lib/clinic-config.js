// Safe to import from both server and client code. Edit these to match the clinic.

export const SERVICES = [
  "Dental Checkup",
  "Teeth Cleaning",
  "Tooth Filling",
  "Gum Treatment",
  "Retainers",
  "Something else",
];

// 0 = Sunday ... 6 = Saturday. Days the clinic is closed.
export const CLOSED_WEEKDAYS = [0];

// Appointment start times, every 30 minutes from 09:00 to 16:30.
function buildSlots(startHour = 9, endHour = 17, stepMin = 30) {
  const out = [];
  for (let m = startHour * 60; m < endHour * 60; m += stepMin) {
    out.push(`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
  }
  return out;
}
export const SLOTS = buildSlots();

export const MAX_DAYS_AHEAD = 60;
