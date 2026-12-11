const INK = 'var(--ink)';
const ACCENT = 'var(--acc)';
const BACKGROUND = 'var(--bg)';
const SOFT = 'var(--soft)';
const BIRD_PATH = 'M2 14 L12 10 L16 2 L19 10 L30 8 L21 15 L14 22 L12 16 Z';
const BIRD_PATH_FLAP = 'M2 14 L12 10 L15 8 L19 10 L30 8 L21 15 L15 17 L12 16 Z';

function isIndented(line) {
  return line % 4 === 1 || line % 4 === 2;
}

function typingCode(x, y, lines, width, delay) {
  let html = '';
  for (let i = 0; i < lines; i++) {
    const indent = isIndented(i) ? 14 : 0;
    const length = (width - indent) * (.35 + seededRandom(31 + i)() * .6) | 0;
    const color = i % 5 === 3 ? ACCENT : INK;
    html += `<rect class="type-in own-box" x="${x + indent}" y="${y + i * 14}" width="${length}" height="5" fill="${color}" style="animation-delay:${delay + i * .12}s"/>`;
  }
  return html;
}

function codeBlock(x, y, width) {
  let html = '';
  for (let i = 0; i < 16; i++) {
    const indent = isIndented(i) ? 12 : 0;
    const length = (width - indent) * (.3 + seededRandom(60 + i % 8)() * .65) | 0;
    const color = i % 6 === 4 ? ACCENT : INK;
    html += `<rect x="${x + indent}" y="${y + i * 15}" width="${length}" height="5" fill="${color}"/>`;
  }
  return html;
}

function apprenticeshipScene() {
  return `
    <g class="lid own-box">
      <rect x="130" y="160" width="240" height="160" rx="8" fill="none" stroke="${INK}" stroke-width="4"/>
      <rect x="146" y="176" width="208" height="128" fill="${SOFT}"/>
    </g>
    ${typingCode(162, 192, 6, 170, .9)}
    <rect class="blink" x="162" y="278" width="10" height="12" fill="${ACCENT}"/>
    <path d="M96 330 H404 L384 356 H116Z" fill="${INK}"/>
    <rect x="226" y="330" width="48" height="6" fill="${BACKGROUND}"/>`;
}

function engineerScene() {
  const bars = [60, 100, 76, 130].map((height, i) =>
    `<rect class="bar own-box" x="${100 + i * 36}" y="${270 - height}" width="22" height="${height}" fill="${i === 3 ? ACCENT : INK}" style="animation-delay:${.7 + i * .15}s"/>`
  ).join('');
  return `
    <path d="M24 400 H476" stroke="${INK}" stroke-width="5"/>
    <g class="rise">
      <rect x="242" y="300" width="16" height="96" fill="${INK}"/>
      <rect x="206" y="392" width="88" height="8" fill="${INK}"/>
      <rect x="70" y="100" width="360" height="200" rx="8" fill="${SOFT}" stroke="${INK}" stroke-width="4"/>
      ${bars}
      <path d="M96 271 H244" stroke="${INK}" stroke-width="2"/>
      <path d="M266 120 V280" stroke="${INK}" stroke-width="1.5" opacity=".4"/>
      <g clip-path="url(#screen-clip)"><g class="scroll">${codeBlock(284, 124, 126)}${codeBlock(284, 244, 126)}</g></g>
    </g>
    <rect x="170" y="382" width="140" height="12" rx="3" fill="${INK}"/>
    <g class="slide" style="animation-delay:1.3s">
      <rect x="70" y="358" width="36" height="38" fill="${ACCENT}"/>
      <path d="M106 366 h8 a9 9 0 0 1 0 18 h-8" fill="none" stroke="${ACCENT}" stroke-width="5"/>
    </g>`;
}

function trainerScene() {
  return `
    <g class="rise">
      <circle cx="150" cy="210" r="40" fill="${INK}"/>
      <path d="M90 420 V300 Q90 262 150 262 Q210 262 210 300 V420Z" fill="${INK}"/>
    </g>
    <g class="pop own-box" style="animation-delay:.7s">
      <circle cx="350" cy="262" r="28" fill="${ACCENT}"/>
      <path d="M308 420 V336 Q308 304 350 304 Q392 304 392 336 V420Z" fill="${ACCENT}"/>
    </g>
    <path d="M40 420 H460" stroke="${INK}" stroke-width="4"/>
    <path d="M216 420 L230 384 H290 L304 420Z" fill="none" stroke="${INK}" stroke-width="3"/>
    <path id="handover" d="M190 170 Q260 70 330 200" fill="none" stroke="${INK}" stroke-width="1.5" stroke-dasharray="4 6"/>
    <g>
      <animateMotion dur="2.4s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;.6;1" calcMode="linear"><mpath href="#handover"/></animateMotion>
      <text x="-14" y="6" font-size="16" font-weight="600" fill="${INK}">&lt;/&gt;</text>
    </g>`;
}

function studyScene() {
  const wires = [['wire-left', 'M170 214 H90 V170'], ['wire-right', 'M330 214 H410 V170']].map(([id, path], i) => `
    <path id="${id}" d="${path}" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="4 5"/>
    <rect width="10" height="10" x="-5" y="-5" fill="${ACCENT}">
      <animateMotion dur="2.2s" begin="${i * 1.1}s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;.6;1" calcMode="linear"><mpath href="#${id}"/></animateMotion>
    </rect>`
  ).join('');
  const servers = [1, 0].map(i => `
    <g class="drop" style="animation-delay:${(1 - i) * .25}s">
      <rect x="170" y="${280 + i * 44}" width="160" height="34" fill="${INK}"/>
      <circle class="led" cx="306" cy="${297 + i * 44}" r="5" fill="${ACCENT}" style="animation-delay:${i * .5}s"/>
    </g>`
  ).join('');
  return `
    ${wires}
    <g class="pop own-box" style="animation-delay:1.2s">
      <g transform="translate(90 140)">
        <circle r="30" fill="${SOFT}" stroke="${INK}" stroke-width="2.5"/>
        <text x="-14" y="6" font-size="17" font-weight="600" fill="${INK}">&lt;/&gt;</text>
      </g>
    </g>
    <g class="pop own-box" style="animation-delay:1.4s">
      <g transform="translate(410 140)">
        <circle r="30" fill="${ACCENT}" stroke="${INK}" stroke-width="2.5"/>
        <path d="M-11 0 L-3 9 L12 -9" fill="none" stroke="${INK}" stroke-width="4"/>
      </g>
    </g>
    <g class="drop" style="animation-delay:.6s">
      <rect x="170" y="160" width="160" height="108" fill="${INK}"/>
      <rect class="eye own-box" x="208" y="190" width="28" height="34" rx="7" fill="${ACCENT}"/>
      <rect class="eye own-box" x="264" y="190" width="28" height="34" rx="7" fill="${ACCENT}"/>
    </g>
    ${servers}`;
}

function outsideScene() {
  return `
    <g class="rise" style="animation-delay:.3s;animation-duration:1.4s"><circle cx="400" cy="110" r="50" fill="${ACCENT}"/></g>
    <g class="rise">
      <path d="M0 500 V380 L90 300 L150 350 L240 236 L330 340 L385 296 L500 376 V500Z" fill="${INK}"/>
      <path d="M240 236 L262 264 L248 260 L236 272 L222 259Z" fill="${BACKGROUND}"/>
      <path d="M90 300 L104 312 L90 309 L80 316Z" fill="${BACKGROUND}"/>
    </g>
    <path class="trail" d="M20 300 C80 230 60 150 130 170 S190 260 150 250 S120 160 200 150" fill="none" stroke="${ACCENT}" stroke-width="6" stroke-linecap="round"/>
    <g class="fly-in"><g class="glide"><g transform="translate(150 112) scale(5.6)">
      <path d="${BIRD_PATH}" fill="${INK}" stroke="${BACKGROUND}" stroke-width=".35" stroke-linejoin="round">
        <animate attributeName="d" dur="1s" repeatCount="indefinite" values="${BIRD_PATH};${BIRD_PATH_FLAP};${BIRD_PATH}" keyTimes="0;.5;1" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1"/>
      </path>
    </g></g></g>
    <g transform="translate(70 452)">
      <circle r="18" fill="${BACKGROUND}" stroke="${BACKGROUND}" stroke-width="2"/>
      <path d="M0 -8 L7.6 -2.5 L4.7 6.5 H-4.7 L-7.6 -2.5Z" fill="${INK}"/>
    </g>`;
}

const sceneDrawings = [apprenticeshipScene, engineerScene, trainerScene, studyScene, outsideScene];

document.getElementById('stage').innerHTML =
  '<defs><clipPath id="screen-clip"><rect x="278" y="114" width="140" height="172"/></clipPath></defs>' +
  sceneDrawings.map((draw, i) => `<g id="scene-${i}" class="scene">${draw()}</g>`).join('');

const scenes = [...document.querySelectorAll('.scene')];
const steps = [...document.querySelectorAll('.step')];

function showStep(activeStep) {
  steps.forEach(step => step.classList.toggle('on', step === activeStep));
  scenes.forEach((scene, i) => scene.classList.toggle('on', i === Number(activeStep.dataset.scene)));
}

const stepObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) showStep(entry.target);
  });
}, { rootMargin: '-45% 0px -45% 0px' });

steps.forEach(step => stepObserver.observe(step));
showStep(steps[0]);
