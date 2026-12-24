// Días festivos en que la barbería cierra: los de descanso obligatorio en México.
// Para agregar otro de fecha fija, súmalo a FIXED como 'mes-día'.
const isHoliday = (() => {
  const FIXED = ['1-1', '5-1', '9-16', '12-25'];
  const MONDAYS = { 2: 1, 3: 3, 11: 3 }; // mes: qué lunes (1.º de febrero, 3.º de marzo y noviembre)

  // Recibe una fecha en UTC, sin hora
  return date => {
    const month = date.getUTCMonth() + 1;
    const day = date.getUTCDate();
    if (FIXED.includes(`${month}-${day}`)) return true;
    if (month === 10 && day === 1 && (date.getUTCFullYear() - 2024) % 6 === 0) return true; // cambio de gobierno
    return date.getUTCDay() === 1 && Math.ceil(day / 7) === MONDAYS[month];
  };
})();

// Horario por día, en horas de 24. `last` es la última cita.
// Devuelve null si ese día está cerrado: domingos y festivos.
const hoursFor = date => {
  const weekday = date.getUTCDay();
  if (weekday === 0 || isHoliday(date)) return null;
  return weekday === 6 ? { open: 8, close: 16, last: 14 } : { open: 15, close: 21, last: 19 };
};
