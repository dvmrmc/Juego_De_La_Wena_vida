/* Ilustraciones SVG originales, estilo dibujo animado cutre de los 90:
   trazos gordos, colores chillones y líneas que "tiemblan" (filtro #wob). */
(function () {
  const INK = '#111';
  const SKIN = '#f2c38f';
  const st = `stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;
  const thin = `stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"`;

  const svg = (inner, label) =>
    `<svg viewBox="0 0 400 260" class="scene-svg" role="img" aria-label="${label}">` +
    `<g filter="url(#wob)">${inner}</g></svg>`;

  const bubble = (x, y, w, h, text, tx, ty, size = 15) =>
    `<g><path d="M${x},${y} h${w} v${h} h-${w * 0.55} l-14,18 l2,-18 h-${w * 0.45 - 12} z" fill="#fff" ${st}/>` +
    `<text x="${x + w / 2}" y="${y + h / 2 + size / 3}" text-anchor="middle" font-family="Bangers, Impact, sans-serif" font-size="${size}" fill="${INK}">${text}</text></g>` +
    (tx !== undefined ? '' : '');

  const thought = (x, y, r, text, size = 22) =>
    `<circle cx="${x - r - 6}" cy="${y + r + 10}" r="4" fill="#fff" ${thin}/>` +
    `<circle cx="${x - r + 4}" cy="${y + r - 2}" r="7" fill="#fff" ${thin}/>` +
    `<ellipse cx="${x}" cy="${y}" rx="${r * 1.3}" ry="${r}" fill="#fff" ${st}/>` +
    `<text x="${x}" y="${y + size / 3}" text-anchor="middle" font-family="Bangers, Impact, sans-serif" font-size="${size}" fill="${INK}">${text}</text>`;

  function eye(cx, cy, r, px, py) {
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" ${st}/>` +
      `<circle cx="${cx + px}" cy="${cy + py}" r="${r * 0.28}" fill="${INK}"/>`;
  }

  function heartEye(cx, cy) {
    return `<path d="M${cx},${cy + 8} C${cx - 16},${cy - 4} ${cx - 8},${cy - 16} ${cx},${cy - 6} C${cx + 8},${cy - 16} ${cx + 16},${cy - 4} ${cx},${cy + 8}Z" fill="#ff2e6e" ${thin}/>`;
  }

  function head(o) {
    const { x, y, s = 1, skin = SKIN, hair = 'bald', mouth = 'grin', look = [[3, 2], [-3, 1]],
      earrings = 0, tears = false, rot = 0, eyes = 'normal', glasses = false, flower = false, shades = false } = o;
    let h = '';
    // pelo de atrás
    if (hair === 'long') h += `<path d="M-48,-40 C-70,30 -52,70 -30,66 L34,66 C56,70 70,30 48,-40Z" fill="#c9502b" ${st}/>`;
    if (hair === 'nurse') h += `<path d="M-46,-34 C-64,30 -46,58 -28,54 L30,54 C48,58 64,30 46,-34Z" fill="#e7c14a" ${st}/>`;
    // orejas
    h += `<ellipse cx="-42" cy="-10" rx="9" ry="13" fill="${skin}" ${st}/><ellipse cx="42" cy="-14" rx="9" ry="13" fill="${skin}" ${st}/>`;
    for (let i = 0; i < earrings; i++) {
      const side = i % 2 ? 1 : -1;
      const k = Math.floor(i / 2);
      const ex = side * (47 + (k % 2) * 2);
      const ey = -20 + k * 3.2;
      h += `<circle cx="${ex}" cy="${ey}" r="4.5" fill="none" stroke="#ffd400" stroke-width="3"/>`;
    }
    // cara
    h += `<path d="M-40,-14 C-44,-74 44,-80 40,-18 C44,30 20,46 0,46 C-22,46 -42,30 -40,-14Z" fill="${skin}" ${st}/>`;
    // pelo delante
    if (hair === 'bald') h += `<path d="M-20,-54 Q-6,-64 10,-60" stroke="#fff" stroke-width="5" fill="none" opacity=".75" stroke-linecap="round"/>`;
    if (hair === 'spiky') h += `<path d="M-38,-36 L-48,-74 L-26,-56 L-22,-96 L-6,-60 L6,-100 L14,-60 L34,-90 L30,-52 L52,-66 L40,-30 C20,-46 -16,-48 -38,-36Z" fill="#ffd21f" ${st}/>`;
    if (hair === 'shaggy') h += `<path d="M-44,-20 C-56,-70 -10,-92 20,-80 C48,-74 58,-46 44,-22 L36,-40 L28,-28 L18,-46 L6,-30 L-6,-48 L-16,-30 L-26,-46 L-34,-26Z" fill="#6b3d1e" ${st}/>`;
    if (hair === 'long') h += `<path d="M-42,-24 C-48,-80 48,-86 44,-26 C30,-52 -4,-60 -42,-24Z" fill="#c9502b" ${st}/>`;
    if (hair === 'nerd') h += `<path d="M-41,-26 C-46,-78 46,-84 41,-30 C22,-46 0,-42 -12,-58 C-20,-40 -30,-36 -41,-26Z" fill="#2a2a2a" ${st}/>`;
    if (hair === 'nurse') h += `<path d="M-40,-30 C-44,-74 44,-80 40,-34 C20,-52 -18,-52 -40,-30Z" fill="#e7c14a" ${st}/>` +
      `<path d="M-30,-60 L-24,-84 L24,-86 L30,-62 C10,-70 -10,-70 -30,-60Z" fill="#fff" ${st}/>` +
      `<path d="M-4,-80 h8 v5 h5 v8 h-5 v5 h-8 v-5 h-5 v-8 h5z" fill="#e3262f"/>`;
    if (hair === 'mohawk') h += `<path d="M-8,-58 L-16,-92 L-4,-70 L0,-104 L6,-70 L18,-94 L10,-60Z" fill="#ff2ea6" ${st}/>`;
    if (flower) h += `<g transform="translate(32,-46)"><circle r="7" fill="#ff7ad1" ${thin}/><circle cx="12" r="7" fill="#ffe14d" ${thin}/><circle cx="6" cy="10" r="7" fill="#7af0ff" ${thin}/><circle cx="6" cy="4" r="4" fill="#fff" ${thin}/></g>`;
    // ojos
    if (eyes === 'heart') h += heartEye(-15, -24) + heartEye(16, -28);
    else if (eyes === 'x') h += `<path d="M-24,-32 l16,16 M-8,-32 l-16,16 M8,-36 l16,16 M24,-36 l-16,16" ${st}/>`;
    else if (eyes === 'closed') h += `<path d="M-26,-22 q11,8 22,0 M6,-26 q11,8 22,0" fill="none" ${st}/>`;
    else if (eyes === 'wink') h += eye(-15, -24, 13, 3, 2) + `<path d="M5,-26 q11,-8 22,0" fill="none" ${st}/>`;
    else h += eye(-15, -24, 13, look[0][0], look[0][1]) + eye(16, -28, 14, look[1][0], look[1][1]);
    if (glasses) h += `<circle cx="-15" cy="-24" r="16" fill="none" ${st}/><circle cx="16" cy="-28" r="17" fill="none" ${st}/><path d="M1,-26 h-0" ${st}/>`;
    if (shades) h += `<path d="M-34,-34 h32 l-4,18 h-24z M2,-38 h34 l-4,18 h-26z" fill="#111" ${st}/><path d="M-2,-34 h4" ${st}/>`;
    // nariz
    h += `<path d="M2,-12 C22,-6 20,12 2,10" fill="${skin}" ${st}/>`;
    // boca
    if (mouth === 'grin') h += `<path d="M-24,18 Q0,40 26,14 Z" fill="#7a1b1b" ${st}/><path d="M-20,18 h8 v8 h-8z M-11,18 h8 v9 h-8z M-2,17 h8 v9 h-8z M7,16 h8 v8 h-8z" fill="#fffbe0" ${thin}/>`;
    if (mouth === 'cry') h += `<path d="M-20,20 C-24,52 24,52 20,18 C10,10 -10,10 -20,20Z" fill="#7a1b1b" ${st}/><path d="M-10,40 Q0,32 10,40 Q0,46 -10,40Z" fill="#ff7b9c"/>`;
    if (mouth === 'o') h += `<ellipse cx="0" cy="26" rx="8" ry="10" fill="#7a1b1b" ${st}/>`;
    if (mouth === 'flat') h += `<path d="M-14,24 Q0,20 16,22" fill="none" ${st}/>`;
    if (mouth === 'smile') h += `<path d="M-18,18 Q0,36 20,16" fill="none" ${st}/>`;
    if (mouth === 'drool') h += `<path d="M-22,18 Q0,38 24,16 Z" fill="#7a1b1b" ${st}/><path d="M-18,18 h8 v8 h-8z M-8,18 h8 v8 h-8z M2,17 h8 v8 h-8z" fill="#fffbe0" ${thin}/><path d="M16,24 q3,16 0,22 q-4,-6 0,-22z" fill="#9be8ff" ${thin}/>`;
    if (mouth === 'kiss') h += `<path d="M-6,22 q6,-6 12,0 q-6,10 -12,0z" fill="#ff2e6e" ${thin}/>`;
    if (tears) h += `<path d="M-30,-12 q-6,16 0,20 q6,-4 0,-20z M28,-16 q-6,16 0,20 q6,-4 0,-20z" fill="#5cc8ff" ${thin}/>` +
      `<path d="M-34,-6 q-16,10 -22,26 M34,-10 q18,10 24,26" fill="none" stroke="#5cc8ff" stroke-width="5" stroke-linecap="round"/>`;
    return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">${h}</g>`;
  }

  function body(o) {
    const { x, y, s = 1, shirt = '#2b6cd4', text = '', pants = '#3b3b8f', arms = 'down' } = o;
    let b = '';
    // piernas
    b += `<path d="M-26,110 L-28,170 L-6,170 L0,124 L6,170 L28,170 L26,110Z" fill="${pants}" ${st}/>`;
    b += `<path d="M-34,170 h28 v10 h-34z M6,170 h30 v10 h-28z" fill="#222" ${st}/>`;
    // brazos
    if (arms === 'down') b += `<path d="M-34,50 L-52,112 M34,50 L52,112" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M-34,50 L-52,112 M34,50 L52,112" stroke="${SKIN}" stroke-width="9" stroke-linecap="round"/>`;
    if (arms === 'up') b += `<path d="M-34,52 L-62,20 M34,52 L62,20" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M-34,52 L-62,20 M34,52 L62,20" stroke="${SKIN}" stroke-width="9" stroke-linecap="round"/>`;
    if (arms === 'front') b += `<path d="M-34,52 L-20,92 M34,52 L22,92" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M-34,52 L-20,92 M34,52 L22,92" stroke="${SKIN}" stroke-width="9" stroke-linecap="round"/>`;
    // camiseta
    b += `<path d="M-36,40 Q0,30 36,40 L30,116 L-30,116Z" fill="${shirt}" ${st}/>`;
    if (text) b += `<text x="0" y="86" text-anchor="middle" font-family="Bangers, Impact, sans-serif" font-size="15" fill="#fff" stroke="${INK}" stroke-width="1">${text}</text>`;
    return `<g transform="translate(${x},${y}) scale(${s})">${b}</g>`;
  }

  function baby(x, y, s, opts = {}) {
    return `<g transform="translate(${x},${y}) scale(${s})">` +
      `<ellipse cx="0" cy="78" rx="34" ry="30" fill="${SKIN}" ${st}/>` +
      `<path d="M-32,82 Q0,120 32,82 Q0,96 -32,82Z" fill="#fff" ${st}/>` +
      head(Object.assign({ x: 0, y: 0, s: 0.85, hair: 'bald' }, opts)) + `</g>`;
  }

  function crib(x, y, w) {
    let c = `<rect x="${x}" y="${y}" width="${w}" height="70" fill="none" ${st}/>`;
    for (let i = 1; i < 7; i++) c += `<path d="M${x + (w / 7) * i},${y} v70" ${thin}/>`;
    c += `<path d="M${x - 4},${y + 70} h${w + 8} v10 h-${w + 8}z" fill="#d79b5b" ${st}/>`;
    return c;
  }

  const knife = (x, y, r) =>
    `<g transform="translate(${x},${y}) rotate(${r})"><path d="M0,0 L6,-46 Q12,-30 10,0Z" fill="#d7e1ea" ${thin}/><rect x="-2" y="0" width="14" height="18" rx="3" fill="#5b2d0e" ${thin}/></g>`;

  const dollar = (x, y, r) =>
    `<g transform="translate(${x},${y}) rotate(${r})"><rect x="-14" y="-8" width="28" height="16" fill="#8fd46b" ${thin}/><text x="0" y="5" text-anchor="middle" font-family="Bangers, Impact" font-size="13" fill="#1d5b12">€</text></g>`;

  const heart = (x, y, s) =>
    `<path transform="translate(${x},${y}) scale(${s})" d="M0,10 C-18,-4 -10,-18 0,-8 C10,-18 18,-4 0,10Z" fill="#ff2e6e" ${thin}/>`;

  const SCENES = {
    landing: svg(
      `<rect width="400" height="260" fill="#ff9f1c"/>` +
      `<path d="M0,0 L400,0 L400,150 L0,170Z" fill="#7b2ff7"/>` +
      `<circle cx="330" cy="50" r="30" fill="#ffe14d" ${st}/>` +
      `<path d="M140,260 L190,150 L230,150 L330,260Z" fill="#555" ${st}/>` +
      `<path d="M234,256 L214,214 M206,196 L198,178 M195,166 L193,158" stroke="#ffe14d" stroke-width="5" stroke-dasharray="1" stroke-linecap="round"/>` +
      `<path d="M66,96 v150" stroke="${INK}" stroke-width="9"/><path d="M66,96 v150" stroke="#8b5a2b" stroke-width="5"/>` +
      `<path d="M16,60 h150 l24,24 l-24,24 h-150z" fill="#2ec4b6" ${st}/>` +
      `<text x="88" y="80" text-anchor="middle" font-family="Bangers, Impact" font-size="17" fill="#fff" stroke="${INK}" stroke-width="1">EL CAMINO DE LA</text>` +
      `<text x="88" y="100" text-anchor="middle" font-family="Bangers, Impact" font-size="20" fill="#ffe14d" stroke="${INK}" stroke-width="1">WENA VIDA →</text>` +
      body({ x: 300, y: 118, s: 0.7, shirt: '#e3262f', text: 'NO PAIN', arms: 'down' }) +
      head({ x: 300, y: 118, s: 0.7, hair: 'spiky', mouth: 'grin', look: [[4, 0], [4, 1]] }),
      'Un cartel que señala el Camino de la Wena Vida y un chaval mirándolo con cara de no enterarse de nada'
    ),

    fase1: svg(
      `<rect width="400" height="260" fill="#bfe8c4"/>` +
      `<rect y="205" width="400" height="55" fill="#f1e0b0" ${st}/>` +
      `<rect x="10" y="10" width="180" height="28" fill="#fff" ${st}/>` +
      `<text x="100" y="30" text-anchor="middle" font-family="Bangers, Impact" font-size="15" fill="${INK}">SALA DE RECIÉN NACIOS CALVOS</text>` +
      crib(14, 150, 110) +
      baby(68, 116, 0.62, { look: [[0, -4], [-1, -4]], mouth: 'o' }) +
      `<text x="104" y="86" font-family="Bangers, Impact" font-size="34" fill="#e3262f" stroke="${INK}" stroke-width="1.5">¿?</text>` +
      crib(150, 150, 110) +
      knife(158, 150, -30) + knife(250, 148, 30) +
      baby(205, 112, 0.7, { mouth: 'cry', tears: true, earrings: 13, hair: 'mohawk', look: [[0, 0], [0, 0]], eyes: 'closed' }) +
      body({ x: 336, y: 96, s: 0.62, shirt: '#fff', pants: '#fff', text: '☮', arms: 'front' }) +
      head({ x: 336, y: 96, s: 0.62, hair: 'nurse', mouth: 'smile', flower: true, look: [[-4, 2], [-4, 3]] }) +
      `<g transform="translate(316,150) rotate(-20)"><rect x="-10" y="-30" width="20" height="40" rx="5" fill="#fff" ${thin}/>` +
      `<path d="M-6,-30 v-10 h12 v10" fill="#ffb36b" ${thin}/><path d="M-8,-14 q8,-8 16,0 q-8,8 -16,0" fill="#ff2ea6"/><circle cx="0" cy="0" r="4" fill="#7af0ff"/></g>` +
      `<text x="350" y="190" text-anchor="middle" font-family="Bangers, Impact" font-size="12" fill="#ff2ea6">LECHE+TRIPIS</text>` +
      bubble(214, 10, 170, 34, '¡¡BUAAAAA!! ¡¡TRIPIS!!', undefined, undefined, 16),
      'Una sala de bebés calvos: un bebé con trece pendientes y dos navajas berrea pidiendo leche con tripis a una enfermera hippie'
    ),

    fase2: svg(
      `<rect width="400" height="260" fill="#ffe680"/>` +
      Array.from({ length: 10 }, (_, i) => `<path d="M${i * 44 + 10},0 v205" stroke="#f4b942" stroke-width="10"/>`).join('') +
      `<rect y="205" width="400" height="55" fill="#a0522d" ${st}/>` +
      `<circle cx="70" cy="60" r="38" fill="#fff" ${st}/><path d="M70,60 v-28" ${st}/><path d="M70,60 v16" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><circle cx="70" cy="60" r="4" fill="${INK}"/>` +
      `<text x="70" y="120" text-anchor="middle" font-family="Bangers, Impact" font-size="16" fill="${INK}">18:00 MERIENDA</text>` +
      `<rect x="300" y="150" width="70" height="56" fill="#c47a3a" ${st}/>` +
      `<path d="M308,150 q27,-22 54,0 v-8 h-54z" fill="#e3262f" ${st}/><circle cx="335" cy="140" r="9" fill="#fff" ${thin}/>` +
      `<path d="M320,135 q-30,-40 10,-60" fill="none" ${thin} stroke-dasharray="4 4"/>` +
      body({ x: 190, y: 92, s: 0.62, shirt: '#2b6cd4', text: '7 AÑOS', arms: 'front' }) +
      head({ x: 190, y: 92, s: 0.62, hair: 'spiky', mouth: 'grin', look: [[-3, 3], [4, -2]] }) +
      `<g transform="translate(192,152) rotate(-8)"><path d="M-60,0 Q0,-26 60,0 Q0,12 -60,0Z" fill="#e8b45a" ${st}/>` +
      `<path d="M-56,4 Q0,22 56,4 L52,10 Q0,30 -52,10Z" fill="#5a2d0c" ${st}/><path d="M-20,16 q2,14 6,14 q2,-8 -2,-12 M24,14 q2,16 6,16 q2,-8 -2,-14" fill="#5a2d0c" ${thin}/>` +
      `<path d="M-58,12 Q0,34 58,12 Q0,44 -58,12Z" fill="#e8b45a" ${st}/></g>` +
      thought(272, 46, 32, '¿Y AHORA QUÉ?', 15),
      'Un niño de siete años plantado en mitad del pasillo a las seis de la tarde con un bocata de Nocilla gigante'
    ),

    fase3: svg(
      `<rect width="400" height="260" fill="#9b5de5"/>` +
      Array.from({ length: 12 }, (_, i) => dollar(20 + i * 33, 20 + (i * 47) % 140, (i * 37) % 60 - 30)).join('') +
      `<rect y="215" width="400" height="45" fill="#3a0ca3" ${st}/>` +
      body({ x: 120, y: 96, s: 0.64, shirt: '#111', text: '€€€', arms: 'down', pants: '#555' }) +
      `<path d="M98,130 q22,22 44,0" fill="none" stroke="#ffd400" stroke-width="5"/>` +
      head({ x: 120, y: 96, s: 0.64, hair: 'shaggy', mouth: 'grin', shades: true }) +
      dollar(80, 168, -20) + dollar(160, 170, 15) +
      body({ x: 290, y: 100, s: 0.62, shirt: '#ff2e6e', text: '', arms: 'down', pants: '#3b3b8f' }) +
      head({ x: 290, y: 100, s: 0.62, hair: 'long', mouth: 'kiss', eyes: 'wink' }) +
      heart(230, 60, 1.2) + heart(250, 34, 0.8) + heart(214, 30, 0.9) + heart(350, 52, 1) +
      bubble(214, 160, 150, 32, 'OYE... ¿TÚ Y YO...?', undefined, undefined, 15),
      'Un adolescente forrado de billetes mientras su amiga íntima le lanza miraditas y corazones'
    ),

    fase4: svg(
      `<rect width="400" height="260" fill="#8ecae6"/>` +
      `<path d="M0,44 h400" ${st}/><rect x="0" y="0" width="400" height="44" fill="#023047"/>` +
      `<text x="200" y="30" text-anchor="middle" font-family="Bangers, Impact" font-size="20" fill="#ffb703">ESCUELA TÉCNICA SUPERIOR DE INGENIERÍAS</text>` +
      `<rect y="215" width="400" height="45" fill="#bbb" ${st}/>` +
      body({ x: 96, y: 104, s: 0.62, shirt: '#222', text: 'PFC', arms: 'front' }) +
      head({ x: 96, y: 104, s: 0.62, hair: 'shaggy', mouth: 'drool', look: [[5, 1], [5, 0]] }) +
      `<path d="M70,60 L96,48 L124,60 L96,72Z" fill="#111" ${st}/><path d="M122,60 v20" stroke="#ffb703" stroke-width="3"/>` +
      `<g transform="translate(86,170) rotate(-6)"><rect x="-22" y="-16" width="44" height="34" fill="#fff" ${thin}/>` +
      `<text x="0" y="-2" text-anchor="middle" font-family="Comic Neue, Comic Sans MS, cursive" font-weight="700" font-size="8">mi proyecto:</text><text x="0" y="10" text-anchor="middle" font-family="Comic Neue, Comic Sans MS, cursive" font-weight="700" font-size="8">un clip</text></g>` +
      `<g transform="translate(270,120)">` +
      `<path d="M-50,-20 L50,-20 L56,90 L-56,90Z" fill="#adb5bd" ${st}/><circle cx="0" cy="24" r="26" fill="#7af0ff" ${st}/>` +
      `<path d="M-14,24 l10,-12 l6,14 l10,-16" fill="none" stroke="#fff" stroke-width="4"/>` +
      `<path d="M-30,-20 v-30 M30,-20 v-40" ${st}/><circle cx="-30" cy="-54" r="7" fill="#ff2e6e" ${st}/><circle cx="30" cy="-64" r="7" fill="#ffe14d" ${st}/>` +
      `<path d="M38,-72 l10,-10 M42,-60 l14,0 M20,-76 l-6,-12" stroke="#ffe14d" stroke-width="4" stroke-linecap="round"/>` +
      `<rect x="-40" y="58" width="80" height="20" fill="#ffb703" ${thin}/><text x="0" y="73" text-anchor="middle" font-family="Bangers, Impact" font-size="13">PROYECTO BRUTAL</text></g>` +
      body({ x: 360, y: 120, s: 0.5, shirt: '#fff', text: '', arms: 'up', pants: '#6c757d' }) +
      head({ x: 360, y: 120, s: 0.5, hair: 'nerd', mouth: 'smile', glasses: true, look: [[-3, 0], [-3, 0]] }),
      'Un recién ingeniero con un proyecto de fin de carrera penoso mirando con envidia la máquina revolucionaria de otro alumno'
    ),

    muerte: svg(
      `<rect width="400" height="260" fill="#14213d"/>` +
      `<circle cx="330" cy="50" r="28" fill="#fefae0" ${st}/>` +
      `<rect y="200" width="400" height="60" fill="#386641" ${st}/>` +
      `<path d="M130,206 L130,120 Q130,76 180,76 Q230,76 230,120 L230,206Z" fill="#adb5bd" ${st}/>` +
      `<text x="180" y="124" text-anchor="middle" font-family="Bangers, Impact" font-size="30" fill="${INK}">R.I.P.</text>` +
      `<text x="180" y="150" text-anchor="middle" font-family="Bangers, Impact" font-size="14" fill="${INK}">AQUÍ YACE</text>` +
      `<text x="180" y="168" text-anchor="middle" font-family="Bangers, Impact" font-size="14" fill="${INK}">UN PRINGAO</text>` +
      `<g opacity=".9"><path d="M280,200 C260,170 270,120 300,110 C330,100 350,130 340,200 L330,190 L320,200 L310,190 L300,200 L290,190Z" fill="#fff" ${st}/>` +
      `</g>` + head({ x: 306, y: 112, s: 0.42, skin: '#fff', eyes: 'x', mouth: 'o', hair: 'spiky' }) +
      `<text x="70" y="60" font-family="Bangers, Impact" font-size="26" fill="#ff2e6e" stroke="${INK}" stroke-width="1" transform="rotate(-10 70 60)">JUAJUAJUA</text>` +
      `<text x="250" y="240" font-family="Bangers, Impact" font-size="18" fill="#ffe14d" stroke="${INK}" stroke-width="1" transform="rotate(6 250 240)">JUAJUAJUA</text>`,
      'Una lápida que pone R.I.P. aquí yace un pringao y un fantasma con ojos en cruz'
    ),

    victoria: svg(
      `<rect width="400" height="260" fill="#ffbe0b"/>` +
      Array.from({ length: 16 }, (_, i) => `<path d="M200,130 L${200 + Math.cos(i / 16 * Math.PI * 2) * 400},${130 + Math.sin(i / 16 * Math.PI * 2) * 400} L${200 + Math.cos((i + 0.5) / 16 * Math.PI * 2) * 400},${130 + Math.sin((i + 0.5) / 16 * Math.PI * 2) * 400}Z" fill="#fb5607"/>`).join('') +
      `<path d="M60,20 l-20,50 h18 l-14,44 l40,-60 h-20 l16,-34z" fill="#ffe14d" ${st}/>` +
      `<path d="M330,20 l-20,50 h18 l-14,44 l40,-60 h-20 l16,-34z" fill="#ffe14d" ${st}/>` +
      `<g transform="translate(200,190)"><path d="M-120,10 Q0,70 120,10" fill="none" stroke="#8b5a2b" stroke-width="10"/>` +
      `<path d="M-120,10 Q0,70 120,10" fill="none" ${st}/></g>` +
      body({ x: 200, y: 80, s: 0.66, shirt: '#06d6a0', text: 'WENA VIDA', arms: 'up' }) +
      head({ x: 200, y: 80, s: 0.66, hair: 'spiky', mouth: 'grin', shades: true }) +
      dollar(90, 150, -20) + dollar(310, 150, 20) + dollar(130, 210, 10) + dollar(270, 214, -10),
      'El protagonista con gafas de sol, rodeado de rayos y billetes: ha alcanzado la Wena Vida'
    )
  };

  window.SCENES = SCENES;
})();
