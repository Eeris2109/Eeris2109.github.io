(() => {
const section = document.querySelector(".hero");
if (!section) return;

const canvas = document.createElement("canvas");
canvas.className = "hero-network";
canvas.setAttribute("aria-hidden", "true");
section.prepend(canvas);

const ctx = canvas.getContext("2d");
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const columns = 34;
const rows = 15;
let width = 0;
let height = 0;
let ratio = 1;
let time = 0;
let frame = 0;

function resize() {
  const bounds = section.getBoundingClientRect();
  width = bounds.width;
  height = bounds.height;
  ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  draw();
}

function point(column, row, phase) {
  const u = column / (columns - 1);
  const v = row / (rows - 1);
  const ridge = height * (0.86 - u * 0.74);
  const swell = Math.sin(u * 8 - phase * 0.7) * height * 0.035 * (0.2 + u * 0.8);
  const ripple = Math.sin(u * 17 - phase * 0.9 + v * 2.4) * height * 0.009;
  return {
    x: u * width + Math.sin(v * 2 + phase + u * 6) * 5,
    y: ridge + (v - 0.08) * height * 0.63 + swell + ripple
  };
}

function draw() {
  ctx.clearRect(0, 0, width, height);
  const grid = [];
  for (let c = 0; c < columns; c++) {
    grid[c] = [];
    for (let r = 0; r < rows; r++) grid[c][r] = point(c, r, time);
  }

  for (let c = 0; c < columns - 1; c++) {
    const u = c / (columns - 1);
    for (let r = 0; r < rows - 1; r++) {
      const p = grid[c][r];
      const right = grid[c + 1][r];
      const below = grid[c][r + 1];
      const diagonal = grid[c + 1][r + 1];
      const v = r / (rows - 1);
      const visibility = Math.max(0, Math.min(1, (u - 0.06) / 0.62));
      const crest = Math.max(0, 1 - Math.abs(v - (0.48 - u * 0.1)) * 1.8);
      const shimmer = 0.72 + Math.sin(c * 0.38 + r * 0.23 - time * 1.4) * 0.28;
      const alpha = (0.045 + visibility * (0.11 + crest * 0.28) * shimmer);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(right.x, right.y);
      ctx.lineTo(diagonal.x, diagonal.y);
      ctx.lineTo(below.x, below.y);
      ctx.closePath();
      ctx.strokeStyle = `rgba(27, 128, 255, ${alpha})`;
      ctx.lineWidth = 0.72 + visibility * crest * 0.45;
      ctx.stroke();

      ctx.beginPath();
      if ((c + r) % 2 === 0) {
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(diagonal.x, diagonal.y);
      } else {
        ctx.moveTo(right.x, right.y);
        ctx.lineTo(below.x, below.y);
      }
      ctx.strokeStyle = `rgba(39, 151, 255, ${alpha * 0.8})`;
      ctx.stroke();
    }
  }

  for (let c = 0; c < columns; c++) {
    const u = c / (columns - 1);
    for (let r = 0; r < rows; r++) {
      const v = r / (rows - 1);
      const p = grid[c][r];
      const visibility = Math.max(0, Math.min(1, (u - 0.06) / 0.65));
      const travelingGlow = Math.max(0, 1 - Math.abs(Math.sin(c * 0.22 + r * 0.11 - time * 0.8)));
      const selected = Math.sin(c * 12.9898 + r * 78.233) > 0.25;
      const glow = visibility * (selected ? 0.35 + travelingGlow * 0.65 : travelingGlow * 0.5);
      const radius = 0.85 + glow * 2.4;
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(71, 190, 255, ${0.14 + glow * 0.86})`;
      ctx.shadowColor = "rgba(0, 132, 255, .9)";
      ctx.shadowBlur = glow * 16;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }
}

function animate() {
  time += 0.012;
  draw();
  frame = window.requestAnimationFrame(animate);
}

new ResizeObserver(resize).observe(section);
resize();
if (!motionPreference.matches) frame = window.requestAnimationFrame(animate);
motionPreference.addEventListener?.("change", () => {
  if (motionPreference.matches) {
    window.cancelAnimationFrame(frame);
    time = 0;
    draw();
  } else {
    frame = window.requestAnimationFrame(animate);
  }
});

})();
