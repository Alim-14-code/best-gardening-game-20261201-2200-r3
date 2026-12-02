// Kebun Asep — demo presets: real game states for screenshots, built with
// the game's own state (newGameState + plot fields), never faked pixels.
// ?demo=start | growth | harvest | finale
import { newGameState } from './state.js';

function setPlot(state, index, crop, growth, moisture, extra = {}) {
  const plot = state.plots[index];
  plot.crop = crop;
  plot.growth = growth;
  plot.moisture = moisture;
  plot.dryDays = 0;
  plot.wilted = false;
  plot.pest = 0;
  plot.perfect = false;
  Object.assign(plot, extra);
}

export function applyDemo(state, name) {
  if (name === 'start') {
    // Day 1: first seeds in the ground, watering can in hand, rain tomorrow.
    state.forecast = ['sun', 'rain', 'sun', 'sun', 'rain', 'sun', 'sun', 'sun',
      'rain', 'sun', 'sun', 'rain', 'sun', 'sun', 'sun', 'rain', 'sun', 'sun',
      'sun', 'rain', 'sun', 'sun', 'rain', 'sun', 'sun', 'sun', 'rain', 'sun'];
    setPlot(state, 0, 'kangkung', 1, 80);
    setPlot(state, 1, 'kangkung', 0, 75);
    setPlot(state, 2, 'wortel', 0, 70);
    setPlot(state, 5, 'cabai', 0, 70);
    state.plots[6].moisture = 85;
    state.tool = 'water';
    state.message = 'Hari pertama! Benih sudah ditanam — siram bedengan agar tumbuh.';
    state.messageTimer = 99;
    return true;
  }
  if (name === 'growth') {
    // Day 9, week 2: beds at every stage, a pest to chase, low soil to feed.
    state.forecast = ['sun', 'rain', 'sun', 'sun', 'rain', 'sun', 'sun', 'sun',
      'rain', 'rain', 'sun', 'rain', 'sun', 'sun', 'sun', 'rain', 'sun', 'sun',
      'sun', 'rain', 'sun', 'sun', 'rain', 'sun', 'sun', 'sun', 'rain', 'sun'];
    state.day = 9;
    state.coins = 96;
    state.earned = 78;
    state.compost = 3;
    state.seeds = { kangkung: 4, wortel: 3, cabai: 3, stroberi: 2, tomat: 4, jagung: 1, labu: 2 };
    state.harvested = { kangkung: 4, wortel: 2, cabai: 2, stroberi: 0, tomat: 0, jagung: 0, labu: 0 };
    state.weekHarvest = { kangkung: 1, wortel: 0, cabai: 2, stroberi: 0, tomat: 0, jagung: 0, labu: 0 };
    setPlot(state, 0, 'kangkung', 2, 90, { perfect: true });   // mature, perfect
    setPlot(state, 1, 'kangkung', 1, 65);   // sprout
    setPlot(state, 2, 'wortel', 2, 55);     // growing
    setPlot(state, 3, 'stroberi', 1, 80);   // sprout
    setPlot(state, 4, 'labu', 3, 45);       // growing, low soil
    setPlot(state, 5, 'cabai', 0, 70);      // seed
    setPlot(state, 6, 'cabai', 3, 60);      // mature
    setPlot(state, 7, 'tomat', 2, 40, { pest: 1 }); // growing + pest
    state.plots[8].moisture = 88;
    setPlot(state, 9, 'tomat', 3, 72);      // growing
    setPlot(state, 10, 'jagung', 2, 58);    // young
    setPlot(state, 11, 'wortel', 3, 66);    // mature
    setPlot(state, 12, 'kangkung', 0, 77);  // seed
    state.plots[4].fertility = 30;          // poor soil, needs compost
    state.tool = 'water';
    state.message = 'Minggu 2: wortel dibayar ganda! Ada hama di tomat — usir dengan cangkul.';
    state.messageTimer = 99;
    return true;
  }
  if (name === 'harvest') {
    // Day 16, week 3: a rich garden, several crops ripe, perfect stars.
    state.forecast = ['sun', 'rain', 'sun', 'sun', 'rain', 'sun', 'sun', 'sun',
      'rain', 'sun', 'sun', 'rain', 'sun', 'sun', 'sun', 'rain', 'sun', 'sun',
      'sun', 'rain', 'sun', 'sun', 'rain', 'sun', 'sun', 'sun', 'rain', 'sun'];
    state.day = 16;
    state.coins = 340;
    state.earned = 322;
    state.compost = 1;
    state.perfectHarvests = 3;
    state.seeds = { kangkung: 2, wortel: 2, cabai: 5, stroberi: 1, tomat: 2, jagung: 1, labu: 1 };
    state.harvested = { kangkung: 9, wortel: 4, cabai: 6, stroberi: 3, tomat: 4, jagung: 0, labu: 1 };
    state.weekHarvest = { kangkung: 2, wortel: 0, cabai: 1, stroberi: 0, tomat: 1, jagung: 0, labu: 0 };
    setPlot(state, 0, 'tomat', 4, 85, { perfect: true });    // mature, perfect
    setPlot(state, 1, 'labu', 6, 70, { perfect: true });     // mature, perfect
    setPlot(state, 2, 'kangkung', 2, 60, { perfect: true }); // mature, perfect
    setPlot(state, 3, 'cabai', 3, 75, { perfect: true });    // mature, perfect
    setPlot(state, 4, 'stroberi', 3, 50);   // growing
    setPlot(state, 5, 'stroberi', 2, 65);   // regrowing after harvest
    setPlot(state, 6, 'jagung', 3, 80);     // growing
    setPlot(state, 7, 'wortel', 2, 45);     // growing
    setPlot(state, 8, 'kangkung', 0, 90);   // seed
    setPlot(state, 9, 'tomat', 4, 78);      // mature
    setPlot(state, 10, 'cabai', 2, 55);     // growing
    setPlot(state, 11, 'labu', 2, 62);      // young
    setPlot(state, 12, 'jagung', 1, 70);    // sprout
    state.tool = 'harvest';
    state.message = 'Minggu 3: cabai dibayar ganda! Panen yang matang sebelum layu.';
    state.messageTimer = 99;
    return true;
  }
  if (name === 'finale') {
    // Day 28, season won: Panen Raya reached, full harvest tally.
    state.forecast = ['sun', 'rain', 'sun', 'sun', 'rain', 'sun', 'sun', 'sun',
      'rain', 'sun', 'sun', 'rain', 'sun', 'sun', 'sun', 'rain', 'sun', 'sun',
      'sun', 'rain', 'sun', 'sun', 'rain', 'sun', 'sun', 'sun', 'rain', 'sun'];
    state.day = 28;
    state.coins = 1284;
    state.earned = 1266;
    state.compost = 2;
    state.perfectHarvests = 9;
    state.seeds = { kangkung: 1, wortel: 1, cabai: 2, stroberi: 1, tomat: 1, jagung: 0, labu: 0 };
    state.harvested = { kangkung: 18, wortel: 9, cabai: 12, stroberi: 8, tomat: 9, jagung: 4, labu: 3 };
    state.weekHarvest = { kangkung: 3, wortel: 1, cabai: 2, stroberi: 1, tomat: 0, jagung: 0, labu: 2 };
    state.goalDone = { 1: true, 2: true, 3: true, 4: true };
    setPlot(state, 0, 'tomat', 4, 85, { perfect: true });
    setPlot(state, 1, 'labu', 6, 70, { perfect: true });
    setPlot(state, 2, 'stroberi', 4, 80, { perfect: true });
    setPlot(state, 3, 'cabai', 3, 75, { perfect: true });
    setPlot(state, 4, 'jagung', 5, 60, { perfect: true });
    setPlot(state, 5, 'kangkung', 2, 66, { perfect: true });
    setPlot(state, 6, 'wortel', 3, 72, { perfect: true });
    setPlot(state, 7, 'tomat', 3, 55);
    state.over = true;
    state.won = true;
    state.dayReport = [
      '🎉 PANEN RAYA! 1284 koin — target 1200 tercapai!',
      '⭐ 9 panen sempurna musim ini.',
      '🎯 Semua target mingguan tercapai (+165 koin).',
    ];
    state.reportTimer = 99;
    state.tool = 'harvest';
    state.message = 'Panen Raya! Tekan R untuk musim baru.';
    state.messageTimer = 99;
    return true;
  }
  return false;
}

export { newGameState };
