// Kebun Asep — weather: a season forecast rolled once per season, so
// the player can plan around rain instead of guessing. Rain at night
// waters every bed; a dry spell means the can does the work.
export const RAIN_CHANCE = 0.22;

/** Roll a 28-day forecast: 'sun' or 'rain' for each day. */
export function rollForecast(days) {
  const out = [];
  for (let i = 0; i < days; i++) out.push(Math.random() < RAIN_CHANCE ? 'rain' : 'sun');
  return out;
}

/** Weather glyph for a day, for the calendar and the forecast line. */
export function weatherGlyph(w) {
  return w === 'rain' ? '🌧️' : '☀️';
}

/** Short label for tomorrow's weather, shown under the calendar. */
export function forecastLabel(forecast, day) {
  if (day >= forecast.length) return 'Musim berakhir.';
  const w = forecast[day]; // forecast is 0-based: forecast[day] is day+1
  return w === 'rain'
    ? `Besok (Hari ${day + 1}): 🌧️ Hujan — tanah akan basah sendiri.`
    : `Besok (Hari ${day + 1}): ☀️ Cerah — siram bedengan yang kering.`;
}
