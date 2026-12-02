// Kebun Asep — game state: beds, soil, water, fertility, pests, seeds,
// harvest and the season. Water, soil fertility and pests all carry
// between days: a bed stays damp overnight, poor soil slows growth,
// and a pest left alone wilts its crop.
import { CROPS, CROP_ORDER, SEASON_DAYS, sellPriceOf } from './crops.js';
import { rollForecast } from './weather.js';
import { goalForWeek, emptyWeekHarvest } from './goals.js';

export const COLS = 5;
export const ROWS = 4;
export const PLOT_COUNT = COLS * ROWS;
export const GOAL_COINS = 1200;
export const COMPOST_COST = 8;
export const PEST_CHANCE = 0.18;
export const WATER_PER_DAY = 12;

export function emptyPlot() {
  return {
    crop: null,      // crop id or null
    growth: 0,       // days of growth banked
    growthBank: 0,   // slow-soil progress: 2 wet days = 1 growth day
    moisture: 35,    // soil water 0..100, carries between days
    fertility: 80,   // soil richness 0..100, harvests wear it down
    dryDays: 0,      // consecutive days ended bone-dry
    wilted: false,
    pest: 0,         // 0 none, 1 fresh, 2 one night old (wilts next)
    perfect: false,  // reached maturity on wet soil: pays +50%
    justWatered: 0,  // animation timer
    justPlanted: 0,  // animation timer
    justFed: 0,      // animation timer
  };
}

export function newGameState() {
  const plots = [];
  for (let i = 0; i < PLOT_COUNT; i++) plots.push(emptyPlot());
  return {
    day: 1,
    coins: 30,
    compost: 2,
    waterLeft: WATER_PER_DAY, // the can holds 12 waterings; refilled each morning
    seeds: { kangkung: 6, wortel: 4, cabai: 4, stroberi: 2, tomat: 3, jagung: 1, labu: 1 },
    harvested: { kangkung: 0, wortel: 0, cabai: 0, stroberi: 0, tomat: 0, jagung: 0, labu: 0 },
    earned: 0,
    perfectHarvests: 0,
    weekHarvest: emptyWeekHarvest(),
    goalDone: {},
    plots,
    tool: 'water',          // 'seed' | 'water' | 'harvest' | 'shovel' | 'compost'
    selectedCrop: 'kangkung',
    forecast: rollForecast(SEASON_DAYS),
    message: 'Selamat datang di Kebun Asep! Pilih benih, klik bedengan kosong untuk menanam.',
    messageTimer: 0,
    over: false,
    won: false,
    dayReport: null,        // overnight summary shown after End Day
    reportTimer: 0,         // seconds the overnight report card stays up
    rainToday: false,
  };
}

export function weekOf(day) {
  return Math.min(4, Math.floor((day - 1) / 7) + 1);
}

/** Plant the selected seed on a plot. Returns a message for the HUD. */
export function plantSeed(state, plotIndex) {
  const plot = state.plots[plotIndex];
  if (state.over) return 'Musim sudah berakhir — mulai musim baru!';
  if (plot.crop) return 'Bedengan ini sudah ditanami.';
  if (plot.wilted) return 'Bersihkan dulu tanaman layu dengan cangkul (X).';
  const crop = CROPS[state.selectedCrop];
  if (state.seeds[crop.id] <= 0) return `Benih ${crop.name} habis — beli dulu di toko benih.`;
  state.seeds[crop.id] -= 1;
  plot.crop = crop.id;
  plot.growth = 0;
  plot.growthBank = 0;
  plot.dryDays = 0;
  plot.wilted = false;
  plot.pest = 0;
  plot.perfect = false;
  plot.justPlanted = 1;
  return `${crop.emoji} ${crop.name} ditanam! Siram agar tumbuh.`;
}

/** Water a plot: soil moisture jumps and carries into the next days.
 *  The can holds 12 waterings a day — choose which beds get water. */
export function waterPlot(state, plotIndex) {
  const plot = state.plots[plotIndex];
  if (state.over) return 'Musim sudah berakhir.';
  if (state.waterLeft <= 0) return 'Kendi air kosong — tunggu besok pagi (hujan bisa membantu!).';
  if (!plot.crop && plot.moisture >= 95) return 'Tanah ini sudah basah kuyup.';
  state.waterLeft -= 1;
  plot.moisture = Math.min(100, plot.moisture + 55);
  plot.justWatered = 1;
  plot.dryDays = 0;
  if (!plot.crop) return 'Tanah disiram — siap ditanami.';
  return `💧 ${CROPS[plot.crop].name} disiram. Tanah lembap sampai besok.`;
}

/** Feed a plot compost: fertility back up, and a planted crop jumps a day. */
export function fertilizePlot(state, plotIndex) {
  const plot = state.plots[plotIndex];
  if (state.over) return 'Musim sudah berakhir.';
  if (state.compost <= 0) return 'Pupuk habis — beli dulu (8 koin).';
  if (plot.fertility >= 95 && !plot.crop) return 'Tanah ini sudah subur.';
  state.compost -= 1;
  plot.fertility = Math.min(100, plot.fertility + 50);
  plot.justFed = 1;
  if (plot.crop && !plot.wilted) {
    plot.growth = Math.min(CROPS[plot.crop].daysToMature, plot.growth + 1);
    if (plot.growth >= CROPS[plot.crop].daysToMature && plot.moisture >= 70) plot.perfect = true;
    return `🧪 ${CROPS[plot.crop].name} dipupuk — tumbuh sehari lebih cepat!`;
  }
  return '🧪 Pupuk ditabur — tanah kembali subur.';
}

/** Harvest a mature crop: coins land at once, harvest tally grows. */
export function harvestPlot(state, plotIndex) {
  const plot = state.plots[plotIndex];
  if (state.over) return 'Musim sudah berakhir.';
  if (!plot.crop) return 'Tidak ada tanaman di sini.';
  if (plot.wilted) return 'Tanaman layu — bersihkan dengan cangkul (X).';
  if (plot.pest > 0) return 'Ada hama di sini — usir dulu dengan cangkul (X).';
  const crop = CROPS[plot.crop];
  if (plot.growth < crop.daysToMature) {
    return `${crop.name} belum matang (${plot.growth}/${crop.daysToMature} hari). Sabar!`;
  }
  const price = sellPriceOf(plot.crop, state.day, plot.perfect);
  const perfect = plot.perfect ? ' ⭐ SEMPURNA!' : '';
  const bonus = price > crop.sellPrice && !plot.perfect ? ' (bonus musim ×2!)' : '';
  state.coins += price;
  state.earned += price;
  state.harvested[plot.crop] += 1;
  state.weekHarvest[plot.crop] = (state.weekHarvest[plot.crop] || 0) + 1;
  if (plot.perfect) state.perfectHarvests += 1;
  // Weekly goal: pay out the moment the quota is met.
  const goal = goalForWeek(weekOf(state.day));
  let goalMsg = '';
  if (goal.crop === plot.crop && !state.goalDone[weekOf(state.day)]
    && state.weekHarvest[plot.crop] >= goal.count) {
    state.goalDone[weekOf(state.day)] = true;
    state.coins += goal.reward;
    state.earned += goal.reward;
    goalMsg = ` 🎯 Target minggu tercapai! +${goal.reward} koin.`;
  }
  // Strawberry regrows instead of clearing the bed.
  if (crop.regrows) {
    plot.growth = Math.max(0, crop.daysToMature - crop.regrowDays);
    plot.perfect = false;
    plot.moisture = Math.max(20, plot.moisture - 10);
    return `${crop.emoji} ${crop.name} dipanen! +${price} koin${perfect}${bonus}${goalMsg} (tumbuh lagi ${crop.regrowDays} hari)`;
  }
  plot.crop = null;
  plot.growth = 0;
  plot.growthBank = 0;
  plot.perfect = false;
  plot.fertility = Math.max(0, plot.fertility - 25);
  plot.moisture = Math.max(20, plot.moisture - 10);
  return `${crop.emoji} ${crop.name} dipanen! +${price} koin${perfect}${bonus}${goalMsg}`;
}

/** Clear a wilted plant or chase a pest away with the shovel. */
export function clearPlot(state, plotIndex) {
  const plot = state.plots[plotIndex];
  if (plot.pest > 0) {
    plot.pest = 0;
    return '🐛 Hama diusir! Tanaman aman lagi.';
  }
  if (!plot.wilted && !plot.crop) return 'Bedengan ini sudah bersih.';
  if (plot.crop && !plot.wilted) return 'Tanaman masih hidup — jangan dicangkul!';
  plot.crop = null;
  plot.growth = 0;
  plot.growthBank = 0;
  plot.wilted = false;
  plot.dryDays = 0;
  plot.pest = 0;
  return 'Bedengan dibersihkan, siap ditanami lagi.';
}

/** Buy one seed of a crop with coins. */
export function buySeed(state, cropId) {
  const crop = CROPS[cropId];
  if (state.over) return 'Musim sudah berakhir.';
  if (state.coins < crop.seedCost) return `Koin tidak cukup untuk benih ${crop.name} (${crop.seedCost} koin).`;
  state.coins -= crop.seedCost;
  state.seeds[cropId] += 1;
  return `Benih ${crop.name} dibeli (${crop.seedCost} koin).`;
}

/** Buy one bag of compost with coins. */
export function buyCompost(state) {
  if (state.over) return 'Musim sudah berakhir.';
  if (state.coins < COMPOST_COST) return `Koin tidak cukup untuk pupuk (${COMPOST_COST} koin).`;
  state.coins -= COMPOST_COST;
  state.compost += 1;
  return `Pupuk kompos dibeli (${COMPOST_COST} koin). Pilih perkakas pupuk (C), lalu klik bedengan.`;
}

/** Apply the tool the player currently holds to a plot. */
export function applyTool(state, plotIndex) {
  let message;
  if (state.tool === 'seed') message = plantSeed(state, plotIndex);
  else if (state.tool === 'water') message = waterPlot(state, plotIndex);
  else if (state.tool === 'harvest') message = harvestPlot(state, plotIndex);
  else if (state.tool === 'compost') message = fertilizePlot(state, plotIndex);
  else message = clearPlot(state, plotIndex);
  state.message = message;
  state.messageTimer = 3.2;
  return message;
}

/**
 * End the day: rain waters the beds, pests creep in, crops grow only
 * where the soil stayed wet (slow on poor soil), dry beds risk wilting,
 * and the calendar advances.
 */
export function endDay(state) {
  if (state.over) return [];
  const report = [];
  let grown = 0;
  let wilted = 0;
  let pested = 0;
  // Tonight's weather is tomorrow's forecast.
  state.rainToday = state.forecast[state.day] === 'rain';
  // One pest may creep onto a planted bed each night.
  if (Math.random() < PEST_CHANCE) {
    const candidates = state.plots
      .map((p, i) => ({ p, i }))
      .filter(({ p }) => p.crop && !p.wilted && p.pest === 0);
    if (candidates.length > 0) {
      const pick = candidates[Math.floor(Math.random() * candidates.length)];
      pick.p.pest = 1;
      pested += 1;
      report.push(`🐛 Hama muncul di ${CROPS[pick.p.crop].name}! Usir dengan cangkul.`);
    }
  }
  for (const plot of state.plots) {
    plot.justWatered = 0;
    plot.justPlanted = 0;
    plot.justFed = 0;
    if (state.rainToday) plot.moisture = Math.min(100, plot.moisture + 30);
    if (plot.pest > 0) {
      plot.pest += 1;
      if (plot.pest >= 3) {
        plot.wilted = true;
        plot.pest = 0;
        wilted += 1;
        report.push(`🥀 ${CROPS[plot.crop].name} layu dimakan hama!`);
      }
      plot.moisture = Math.max(0, plot.moisture - 25);
      continue;
    }
    if (plot.crop && !plot.wilted) {
      const crop = CROPS[plot.crop];
      if (plot.moisture >= 30) {
        if (plot.fertility < 40) {
          // Poor soil: two wet days bank one growth day.
          plot.growthBank += 1;
          if (plot.growthBank >= 2) {
            plot.growthBank = 0;
            plot.growth += 1;
            grown += 1;
          } else {
            report.push(`🌱 ${crop.name} tumbuh pelan — tanah kurus, beri pupuk!`);
          }
        } else {
          plot.growth += 1;
          grown += 1;
        }
        if (plot.growth >= crop.daysToMature) {
          if (plot.moisture >= 70) plot.perfect = true;
          report.push(`${crop.emoji} ${crop.name} sudah matang${plot.perfect ? ' ⭐ SEMPURNA' : ''} — panen!`);
        }
      } else {
        plot.dryDays += 1;
        if (plot.dryDays >= 2) {
          plot.wilted = true;
          wilted += 1;
          report.push(`🥀 ${crop.name} layu karena kekeringan!`);
        } else {
          report.push(`🌵 ${crop.name} kehausan — siram besok pagi.`);
        }
      }
    }
    plot.moisture = Math.max(0, plot.moisture - 25);
  }
  if (state.rainToday) report.unshift('🌧️ Hujan turun semalam — semua tanah lebih lembap.');
  if (grown === 0 && wilted === 0 && pested === 0) {
    report.push('Malam yang tenang. Tidak ada tanaman yang tumbuh — siram lebih rajin!');
  }
  state.day += 1;
  // Dawn: the watering can is refilled for the new day.
  state.waterLeft = WATER_PER_DAY;
  if (state.day > SEASON_DAYS) {
    state.over = true;
    state.won = state.coins >= GOAL_COINS;
    report.push(state.won
      ? `🎉 PANEN RAYA! ${state.coins} koin — target ${GOAL_COINS} tercapai!`
      : `Musim berakhir dengan ${state.coins} koin (target ${GOAL_COINS}). Coba lagi!`);
  } else if (state.day % 7 === 1) {
    state.weekHarvest = emptyWeekHarvest();
    report.push(`📅 Minggu ${weekOf(state.day)} dimulai — target & bonus musim berganti!`);
  }
  state.dayReport = report;
  state.message = `Hari ${Math.min(state.day, SEASON_DAYS)} dimulai.`;
  state.messageTimer = 3.2;
  return report;
}

/** A fresh state for a new season, keeping the same garden shape. */
export function resetSeason() {
  return newGameState();
}

export { CROP_ORDER, CROPS };
