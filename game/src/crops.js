// Kebun Asep — crop catalogue: seven crops on their own schedules.
// Each week of the season rewards one crop double, and strawberry
// regrows after harvest, so the choice of what to plant now matters.
export const SEASON_DAYS = 28;
export const WEEK_BONUS_CROP = ['kangkung', 'wortel', 'cabai', 'stroberi'];

export const CROPS = {
  kangkung: {
    id: 'kangkung', name: 'Kangkung', emoji: '🥬',
    seedCost: 2, sellPrice: 6, daysToMature: 2, regrows: false,
    leaf: '#3fae4a', fruit: '#7ed957', shape: 'leafy', tall: 0.8,
    blurb: 'Cepat panen, untung kecil. Andalan minggu pertama.',
  },
  wortel: {
    id: 'wortel', name: 'Wortel', emoji: '🥕',
    seedCost: 3, sellPrice: 12, daysToMature: 3, regrows: false,
    leaf: '#4c9a3f', fruit: '#f08c1e', shape: 'root', tall: 0.7,
    blurb: 'Akar oranye di bawah, daun rimbun di atas.',
  },
  cabai: {
    id: 'cabai', name: 'Cabai', emoji: '🌶️',
    seedCost: 4, sellPrice: 14, daysToMature: 3, regrows: false,
    leaf: '#2e8b3a', fruit: '#e33e2b', shape: 'pod', tall: 0.85,
    blurb: 'Pedas dan laris. Matang dalam tiga hari.',
  },
  stroberi: {
    id: 'stroberi', name: 'Stroberi', emoji: '🍓',
    seedCost: 5, sellPrice: 20, daysToMature: 4, regrows: true, regrowDays: 2,
    leaf: '#357c2e', fruit: '#e83a5a', shape: 'berry', tall: 0.6,
    blurb: 'Sekali tanam, berbuah lagi tiap dua hari. Manis!',
  },
  tomat: {
    id: 'tomat', name: 'Tomat', emoji: '🍅',
    seedCost: 6, sellPrice: 22, daysToMature: 4, regrows: false,
    leaf: '#357c2e', fruit: '#e8533f', shape: 'round', tall: 1.0,
    blurb: 'Butuh sabar empat hari, bayarannya manis.',
  },
  jagung: {
    id: 'jagung', name: 'Jagung', emoji: '🌽',
    seedCost: 8, sellPrice: 34, daysToMature: 5, regrows: false,
    leaf: '#3d9b4f', fruit: '#f2c230', shape: 'cob', tall: 1.25,
    blurb: 'Menjulang tinggi, tongkol kuning menggiurkan.',
  },
  labu: {
    id: 'labu', name: 'Labu', emoji: '🎃',
    seedCost: 10, sellPrice: 45, daysToMature: 6, regrows: false,
    leaf: '#2f7a33', fruit: '#f08c1e', shape: 'pumpkin', tall: 0.7,
    blurb: 'Raksasa kebun: enam hari, sekali panen langsung kaya.',
  },
};

export const CROP_ORDER = ['kangkung', 'wortel', 'cabai', 'stroberi', 'tomat', 'jagung', 'labu'];

/** The crop the season rewards this week (double sell price). */
export function bonusCropForDay(day) {
  const week = Math.min(3, Math.floor((day - 1) / 7));
  return WEEK_BONUS_CROP[week];
}

/** Sell price of a crop on a given day, with the weekly bonus applied. */
export function sellPriceOf(cropId, day, perfect = false) {
  const crop = CROPS[cropId];
  let price = crop.sellPrice * (bonusCropForDay(day) === cropId ? 2 : 1);
  if (perfect) price = Math.round(price * 1.5);
  return price;
}

/** Growth stage 0..4 of a crop: 0 seed, 1 sprout, 2 young, 3 growing, 4 mature. */
export function growthStage(cropId, growth) {
  const crop = CROPS[cropId];
  if (growth >= crop.daysToMature) return 4;
  if (growth <= 0) return 0;
  const frac = growth / crop.daysToMature;
  if (frac < 0.4) return 1;
  if (frac < 0.7) return 2;
  return 3;
}
