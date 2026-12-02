// Kebun Asep — plant art: every crop draws its own shape at every
// stage, so a bed reads at a glance: seed, sprout, young, growing,
// mature. Sway is time-based, never random, so two runs look alike.
import { CROPS } from './crops.js';

/** Draw one plant of a crop at a stage, rooted at (0,0), growing up. */
export function drawPlant(ctx, crop, stage, cx, baseY, size, wilted, time) {
  const sway = Math.sin(time * 0.002 + cx * 0.7) * 2;
  ctx.save();
  ctx.translate(cx + sway, baseY);
  if (wilted) {
    ctx.strokeStyle = '#8a6d3b'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(6, -14, 14, -18); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-8, -10, -16, -12); ctx.stroke();
    ctx.fillStyle = '#a8873f';
    ctx.beginPath(); ctx.ellipse(16, -18, 9, 4, 0.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-17, -12, 8, 4, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    return;
  }
  if (stage === 0) {
    // Seeds just tucked into the soil.
    ctx.fillStyle = '#e8d8a8';
    for (const dx of [-9, 0, 9]) {
      ctx.beginPath(); ctx.arc(dx, -4, 3.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = '#7fae6a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-11, -9); ctx.lineTo(11, -9); ctx.stroke();
    ctx.restore();
    return;
  }
  const h = size * crop.tall * (stage === 1 ? 0.35 : stage === 2 ? 0.6 : stage === 3 ? 0.85 : 1.0);
  // Stem or vine
  ctx.strokeStyle = '#2e7d32'; ctx.lineWidth = stage >= 3 ? 6 : 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -h); ctx.stroke();
  // Leaves
  ctx.fillStyle = crop.leaf;
  const leaves = stage === 1 ? 2 : stage === 2 ? 4 : stage === 3 ? 5 : 6;
  for (let i = 0; i < leaves; i++) {
    const ang = -Math.PI / 2 + (i - (leaves - 1) / 2) * 0.55;
    const ly = -h * (0.3 + 0.55 * ((i % 2) / 1));
    const lx = Math.cos(ang) * size * 0.42;
    ctx.beginPath();
    ctx.ellipse(lx, ly, size * 0.3, size * 0.13, ang, 0, Math.PI * 2);
    ctx.fill();
  }
  // Fruit, pod, root or pumpkin — the payoff you can see.
  if (stage >= 2) drawFruit(ctx, crop, stage, size, h);
  if (stage === 4) {
    // Ripe sparkle so a mature crop reads at a glance.
    ctx.fillStyle = '#fff8c4';
    const tw = 0.5 + 0.5 * Math.sin(time * 0.006 + cx);
    ctx.globalAlpha = 0.4 + 0.5 * tw;
    ctx.font = '16px sans-serif';
    ctx.fillText('✦', -size * 0.55, -h - 8);
    ctx.fillText('✦', size * 0.45, -h * 0.6);
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

function drawFruit(ctx, crop, stage, size, h) {
  const ripe = stage >= 3;
  const count = stage === 2 ? 2 : stage === 3 ? 3 : 5;
  if (crop.shape === 'leafy') {
    // Kangkung: the leaves ARE the harvest — puff the bush up.
    ctx.fillStyle = '#7ed957';
    for (let i = 0; i < count; i++) {
      const fx = (i % 2 === 0 ? -1 : 1) * size * (0.15 + 0.1 * (i % 3));
      const fy = -h * (0.55 + 0.15 * (i % 3));
      ctx.beginPath(); ctx.ellipse(fx, fy, 9, 6, 0.3 * (i % 2 ? 1 : -1), 0, Math.PI * 2); ctx.fill();
    }
    return;
  }
  if (crop.shape === 'root') {
    // Wortel: orange shoulders poking out of the soil.
    ctx.fillStyle = crop.fruit;
    for (const dx of [-10, 8]) {
      ctx.beginPath(); ctx.ellipse(dx, -3, 6, ripe ? 7 : 5, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.beginPath(); ctx.arc(-12, -5, 2, 0, Math.PI * 2); ctx.fill();
    return;
  }
  if (crop.shape === 'pumpkin') {
    // Labu: one big pumpkin resting on the soil.
    ctx.fillStyle = crop.fruit;
    ctx.beginPath(); ctx.ellipse(0, -8, stage === 4 ? 20 : 13, stage === 4 ? 15 : 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#c96a10'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(0, -26); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.beginPath(); ctx.ellipse(-7, -14, 5, 3, -0.4, 0, Math.PI * 2); ctx.fill();
    return;
  }
  if (crop.shape === 'cob') {
    // Jagung: yellow cobs tucked against the tall stalk.
    ctx.fillStyle = crop.fruit;
    for (const dx of [-9, 9]) {
      ctx.beginPath(); ctx.ellipse(dx, -h * 0.45, 5, 11, 0.15 * (dx < 0 ? -1 : 1), 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#7ed957';
    ctx.beginPath(); ctx.ellipse(0, -h - 2, 8, 4, 0, 0, Math.PI * 2); ctx.fill();
    return;
  }
  // Round fruit, pods and berries hang off the plant.
  ctx.fillStyle = crop.fruit;
  for (let i = 0; i < count; i++) {
    const fx = (i % 2 === 0 ? -1 : 1) * size * (0.18 + 0.12 * (i % 3));
    const fy = -h * (0.25 + 0.2 * (i % 3));
    if (crop.shape === 'pod') {
      // Cabai: slim pods pointing down.
      ctx.beginPath(); ctx.ellipse(fx, fy, 3.5, 8, 0.25 * (fx < 0 ? -1 : 1), 0, Math.PI * 2); ctx.fill();
    } else if (crop.shape === 'berry') {
      // Stroberi: small red hearts with seed dots.
      ctx.beginPath(); ctx.arc(fx, fy, stage === 4 ? 7 : 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd93b';
      ctx.beginPath(); ctx.arc(fx - 2, fy - 1, 1.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = crop.fruit;
    } else {
      // Tomat: round fruit with a shine spot.
      ctx.beginPath(); ctx.arc(fx, fy, stage === 2 ? 5 : stage === 3 ? 7 : 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.beginPath(); ctx.arc(fx - 2, fy - 2, 2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = crop.fruit;
    }
  }
}

/** A pest (ulat) chewing on a plant — drawn over the bed. */
export function drawPest(ctx, cx, baseY, time) {
  const wiggle = Math.sin(time * 0.01 + cx) * 2;
  ctx.save();
  ctx.translate(cx + wiggle, baseY - 26);
  ctx.fillStyle = '#7ec850';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.arc(-12 + i * 8, Math.sin(i * 1.2) * 2, 5.5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#4c9a3f';
  ctx.beginPath(); ctx.arc(14, 0, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#222';
  ctx.beginPath(); ctx.arc(16, -2, 1.5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export { CROPS };
