function drawSignBench() {
  const random = seededRandom(11);
  let html = '';
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 5; col++) {
      const x = 40 + col * 80;
      const y = 55 + row * 95;
      const noise = col / 4;
      const jitter = () => (random() - .5) * 36 * noise;
      let shape;
      if (row === 0) {
        shape = `<circle cx="${x + jitter()}" cy="${y + jitter()}" r="${28 - noise * 6}"/>`;
      } else if (row === 1) {
        shape = `<path d="M${x + jitter()} ${y - 30 + jitter()} L${x + 30 + jitter()} ${y + 24 + jitter()} L${x - 30 + jitter()} ${y + 24 + jitter()}Z"/>`;
      } else {
        shape = `<rect x="${x - 25 + jitter()}" y="${y - 25 + jitter()}" width="50" height="50" transform="rotate(${45 + jitter()} ${x} ${y})"/>`;
      }
      const style = (row + col) % 4 === 0 ? 'filled' : 'outlined';
      html += `<g class="${style}" stroke-width="3" opacity="${1 - noise * .55}">${shape}</g>`;
      for (let k = 0; k < Math.round(noise * 10); k++) {
        html += `<rect class="filled" x="${x + (random() - .5) * 70}" y="${y + (random() - .5) * 70}" width="3" height="3"/>`;
      }
    }
  }
  return html;
}

function drawNlp() {
  const random = seededRandom(23);
  const clusters = [[110, 110], [280, 90], [200, 220], [320, 230]];
  let html = '';
  clusters.forEach(([cx, cy], index) => {
    for (let i = 0; i < 38; i++) {
      const angle = random() * 6.28;
      const distance = random() ** .6 * 52;
      const x = (cx + Math.cos(angle) * distance).toFixed(1);
      const y = (cy + Math.sin(angle) * distance).toFixed(1);
      const radius = (1.5 + random() * 3).toFixed(1);
      html += `<circle class="filled" cx="${x}" cy="${y}" r="${radius}" opacity="${index === 2 ? 1 : .5}"/>`;
    }
  });
  clusters.forEach(([x, y], index) => {
    if (index !== 2) {
      html += `<path class="outlined" d="M200 220 Q${(200 + x) / 2} ${Math.min(y, 220) - 60} ${x} ${y}" stroke-width="2"/>`;
    }
  });
  return html;
}

function drawWatts() {
  let html = '';
  for (let i = 0; i < 10; i++) {
    const style = i < 8 ? 'filled' : 'outlined';
    html += `<rect class="${style}" x="${50 + i * 30}" y="${80 + (9 - i) * 6}" width="20" height="${140 - (9 - i) * 6}" stroke-width="2"/>`;
  }
  html += '<rect class="outlined" x="40" y="70" width="310" height="160" stroke-width="3"/>';
  html += '<rect class="filled" x="350" y="125" width="14" height="50"/>';
  return html;
}

function drawCarbon() {
  const random = seededRandom(41);
  let html = '';
  for (let line = 0; line < 7; line++) {
    let path = '';
    let y = 250 - line * 14;
    for (let x = 0; x <= 400; x += 20) {
      y -= random() * 7 * (x / 400 + .3);
      path += (x ? 'L' : 'M') + x + ' ' + y.toFixed(1);
    }
    const isTop = line === 6;
    html += `<path class="outlined" d="${path}" stroke-width="${isTop ? 5 : 1.5}" opacity="${isTop ? 1 : .45}"/>`;
  }
  html += '<circle class="filled" cx="400" cy="40" r="60"/>';
  return html;
}

document.getElementById('art-signbench').innerHTML = drawSignBench();
document.getElementById('art-nlp').innerHTML = drawNlp();
document.getElementById('art-watts').innerHTML = drawWatts();
document.getElementById('art-carbon').innerHTML = drawCarbon();

const workObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => entry.target.classList.toggle('in-view', entry.isIntersecting));
}, { rootMargin: '-40% 0px -40% 0px' });

if (matchMedia('(hover: none)').matches) {
  document.querySelectorAll('.work').forEach(work => workObserver.observe(work));
}
