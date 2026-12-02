// Kebun Asep — weekly harvest goals: one quota per week, paid in coins
// the moment it is met. Goals give the season a spine: plant for the
// quota, or chase the weekly bonus crop instead.
import { CROPS } from './crops.js';

export const WEEK_GOALS = [
  { crop: 'kangkung', count: 5, reward: 25 },
  { crop: 'cabai', count: 4, reward: 35 },
  { crop: 'tomat', count: 3, reward: 45 },
  { crop: 'labu', count: 2, reward: 60 },
];

/** Goal for a week number 1..4. */
export function goalForWeek(week) {
  return WEEK_GOALS[Math.min(4, Math.max(1, week)) - 1];
}

/** Fresh per-week harvest tallies, reset every Monday. */
export function emptyWeekHarvest() {
  return { kangkung: 0, wortel: 0, cabai: 0, stroberi: 0, tomat: 0, jagung: 0, labu: 0 };
}

/** One-line progress text for the goal panel. */
export function goalProgressText(state, week) {
  const goal = goalForWeek(week);
  const crop = CROPS[goal.crop];
  const have = state.weekHarvest[goal.crop] || 0;
  const done = !!state.goalDone[week];
  if (done) return `✅ Minggu ${week}: ${crop.emoji} ${crop.name} ${goal.count}/${goal.count} — hadiah ${goal.reward} koin diterima!`;
  return `🎯 Target Minggu ${week}: panen ${crop.emoji} ${crop.name} ${have}/${goal.count} — hadiah ${goal.reward} 🪙`;
}
