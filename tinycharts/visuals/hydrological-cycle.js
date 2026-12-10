// The Global Hydrological Cycle (वैश्विक जल चक्र)
// NCERT Class XI Fundamentals of Physical Geography - Chapters 13 & 14
const ABOUT = 'The continuous closed circulation of water through atmosphere, land and ocean (NCERT Class XI Ch 13)';
const C0 = [700, 780], R = 330, RD = 88;
const ANG = { ocean: -90, evaporation: -30, clouds: 30, precipitation: 90, runoff: 150, groundwater: 210 };
const RING = ['ocean', 'evaporation', 'clouds', 'precipitation', 'runoff', 'groundwater'];
const NAMES = {
  ocean: 'Oceanic Reservoir (महासागरीय भंडार)',
  evaporation: 'Evaporation & Transpiration (वाष्पीकरण)',
  clouds: 'Condensation & Cloud Deck (संघनन एवं मेघ)',
  precipitation: 'Precipitation over Land (वर्षण)',
  runoff: 'Surface Runoff & Drainage (धरातलीय अपवाह)',
  groundwater: 'Infiltration & Aquifer Flow (भूमिगत जल)',
};
const NOTES = {
  ocean: 'Contains 97.25% of all global water. Major thermal reservoir driving global heat balance.',
  evaporation: 'Solar insolation converts liquid to vapor. Latent heat of vaporization absorbed (540 cal/g).',
  clouds: 'Rising air cools adiabatically to dew point. Hygroscopic nuclei form cumulus/nimbus clouds.',
  precipitation: 'Moisture condenses into rain, snow or sleet over mountain slopes and continental landmasses.',
  runoff: 'Overland runoff collects into rills, streams, and major river drainage systems flowing toward sea.',
  groundwater: 'Water percolates through soil horizons into unconfined/confined aquifers and discharges as baseflow.',
};
const TINT = {
  ocean: '#d4e5f2',
  evaporation: '#fdf1d6',
  clouds: '#e8edf3',
  precipitation: '#dbe8f5',
  runoff: '#cce2d8',
  groundwater: '#e5decb',
};

let AT = 'ocean', CYCLE_COUNT = 1;
let V = { moistureVolume: 100, isCondensed: false, isRaining: false };

const rad = a => a * Math.PI / 180;
const onRing = (a, r = R) => [C0[0] + r * Math.cos(rad(a)), C0[1] + r * Math.sin(rad(a))];
const centre = id => onRing(ANG[id]);
const disc = (id, grow = 0) => {
  const [x, y] = centre(id);
  return oval(x, y, RD + grow, RD + grow, 48);
};
const arc = (a0, a1, r = R, n = 18) => Array.from({ length: n + 1 }, (_, k) => onRing(a0 + (a1 - a0) * k / n, r));

// Geographical illustration sub-elements
function wave(sx, sy, w = 24) {
  line([[sx - w/2, sy], [sx - w/4, sy - 3], [sx, sy], [sx + w/4, sy - 3], [sx + w/2, sy]], { w: 1, col: '#5f7db5', curve: true });
}

function mountainPeak(x, y, z, h = 80, w = 60) {
  const [bx, by] = P(x, y, z), [tx, ty] = P(x, y, z + h);
  const [lx, ly] = P(x - w, y, z), [rx, ry] = P(x + w, y, z);
  shape([[lx, ly], [tx, ty], [rx, ry], [bx, by + 10]], PAL.slate, { w: 1.2 });
  // snow cap
  const [slx, sly] = P(x - w * 0.35, y, z + h * 0.65);
  const [srx, sry] = P(x + w * 0.35, y, z + h * 0.65);
  flat([[slx, sly], [tx, ty], [srx, sry]], '#ffffff');
}

function rainCloud(sx, sy) {
  shape(blob(sx, sy, 32, 18, 4), '#f0f4f8');
  shape(blob(sx - 16, sy + 4, 22, 14, 2), '#e2e9f1');
  shape(blob(sx + 16, sy + 2, 24, 15, 3), '#ffffff');
  for (let k = -20; k <= 20; k += 8) {
    dash([sx + k, sy + 22], [sx + k - 6, sy + 42], '#5f7db5', 4, 3, 1.2);
  }
}

const SCENES = {
  ocean() {
    flat([P(-80, -80), P(80, -80), P(80, 80), P(-80, 80)], '#c9dcf0');
    put(10, 0, () => {
      for (let i = -60; i <= 60; i += 30) {
        for (let j = -60; j <= 60; j += 30) {
          const [sx, sy] = P(i, j, 4);
          wave(sx, sy, 22);
        }
      }
    });
    put(120, 0, () => {
      box(-20, -20, 0, 40, 40, 16, { top: '#7aa0cc', left: '#5f7db5', marks: false });
    });
    flush();
  },
  evaporation() {
    flat([P(-80, -80), P(80, -80), P(80, 80), P(-80, 80)], '#f8ecc9');
    put(10, 0, () => {
      const [cx, cy] = P(0, 0, 10);
      out.push(`<circle cx="${n1(cx)}" cy="${n1(cy)}" r="22" fill="${PAL.mustard}" stroke="${INK}" stroke-width="1.2"/>`);
      for (let a = 0; a < 360; a += 45) {
        const [r1x, r1y] = [cx + 28 * Math.cos(rad(a)), cy + 28 * Math.sin(rad(a))];
        const [r2x, r2y] = [cx + 38 * Math.cos(rad(a)), cy + 38 * Math.sin(rad(a))];
        line([[r1x, r1y], [r2x, r2y]], { w: 1.5, col: PAL.brick });
      }
      for (let k = -40; k <= 40; k += 20) {
        const [vx, vy] = P(k, 30, 0);
        dash([vx, vy], [vx, vy - 40], '#8ea6c8', 5, 4, 1.4);
      }
    });
    flush();
  },
  clouds() {
    flat([P(-80, -80), P(80, -80), P(80, 80), P(-80, 80)], '#dde7f2');
    put(20, 0, () => {
      const [cx, cy] = P(0, 0, 15);
      cloud(0, 0, 10, { hw: 42, h: 26 });
      shape(blob(cx, cy, 38, 20, 5), '#ffffff');
    });
    flush();
  },
  precipitation() {
    flat([P(-80, -80), P(80, -80), P(80, 80), P(-80, 80)], '#d5e2e8');
    put(10, 0, () => {
      mountainPeak(0, 0, 0, 60, 50);
      const [rx, ry] = P(-20, -10, 70);
      rainCloud(rx, ry);
    });
    flush();
  },
  runoff() {
    flat([P(-80, -80), P(80, -80), P(80, 80), P(-80, 80)], '#c3dcbc');
    put(10, 0, () => {
      tree(-40, -40, 24);
      tree(40, -30, 20);
      tree(30, 40, 22);
      const rpts = [P(-60, 60), P(-20, 30), P(10, 0), P(40, -30), P(70, -60)];
      line(rpts, { w: 4, col: '#5f7db5', curve: true });
    });
    flush();
  },
  groundwater() {
    flat([P(-80, -80), P(80, -80), P(80, 80), P(-80, 80)], '#ded5c1');
    put(10, 0, () => {
      box(-45, -45, -24, 90, 90, 24, { top: '#cdb68e', left: '#8a6a4f', marks: true });
      const [x1, y1] = P(-40, -40, -8), [x2, y2] = P(40, 40, -8);
      dash([x1, y1], [x2, y2], '#5f7db5', 6, 4, 1.5);
    });
    flush();
  },
};

export function make(ctx) {
  let isCycling = false;

  function redraw() {
    begin(108);
    // Draw big title and subtitle
    title('NCERT CLASS XI PHYSICAL GEOGRAPHY · CH 13', 'The Global Hydrological Cycle');
    subtitle('Continuous Circulation of Water through Atmosphere, Hydrosphere & Lithosphere');

    // Central circular ring connecting the 6 reservoirs
    out.push(`<circle cx="${C0[0]}" cy="${C0[1]}" r="${R}" fill="none" stroke="${PAL.sand}" stroke-width="8" stroke-dasharray="8 8"/>`);

    // Draw the 6 stations
    RING.forEach(id => {
      const [cx, cy] = centre(id);
      group(`data-state="${id}" class="${AT === id ? 'lit' : ''}"`, () => {
        // station backing disc
        shape(disc(id), TINT[id], { w: 1.4 });
        if (AT === id) {
          out.push(`<circle cx="${n1(cx)}" cy="${n1(cy)}" r="${RD + 12}" fill="none" stroke="${RED}" stroke-width="3" stroke-dasharray="6 4" class="on"/>`);
        }

        // Draw individual visual scenes
        const saveOx = OX, saveOy = OY;
        OX = cx; OY = cy;
        if (SCENES[id]) SCENES[id]();
        OX = saveOx; OY = saveOy;

        // Label below each station
        out.push(`<text x="${n1(cx)}" y="${n1(cy + RD + 24)}" text-anchor="middle" class="cap" font-size="14" fill="${INK}">${NAMES[id].split(' ')[0]}</text>`);
      });
    });

    // Connecting flux arrows
    for (let i = 0; i < RING.length; i++) {
      const from = RING[i], to = RING[(i + 1) % RING.length];
      const a0 = ANG[from], a1 = ANG[to];
      const midA = (a0 + (a1 < a0 ? a1 + 360 : a1)) / 2;
      const [ax, ay] = onRing(midA, R);
      arrow([[ax - 10, ay - 6], [ax + 10, ay + 6]], { col: '#5f7db5', w: 2.2 });
    }

    // Status display in corner
    status(NAMES[AT], NOTES[AT]);

    footnote('NCERT Subject Code 029 Geography · Continuous Closed Thermodynamic Water Balance Model · 100% Volumetric Mass Conservation');
    finish();
  }

  const go = (to, then = () => {}) => {
    isCycling = true;
    AT = to;
    then();
    redraw();
    isCycling = false;
  };

  ctx.button('solar energy', () => {
    if (AT !== 'ocean' && AT !== 'groundwater') {
      return ctx.no('Solar insolation evaporates liquid water from the ocean and land surfaces.');
    }
    ctx.say('Solar radiation vaporizes water. Moist air ascends into troposphere.');
    go('evaporation', () => { V.isCondensed = false; V.isRaining = false; });
  });

  ctx.button('condense clouds', () => {
    if (AT !== 'evaporation') {
      return ctx.no('Water vapor must be carried aloft into the troposphere to cool to dew point.');
    }
    ctx.say('Adiabatic cooling reaches dew point. Clouds form on hygroscopic nuclei.');
    go('clouds', () => { V.isCondensed = true; });
  });

  ctx.button('precipitate', () => {
    if (AT !== 'clouds') {
      return ctx.no('Precipitation requires clouds with coalesced water droplets.');
    }
    ctx.say('Orographic and convective cooling causes precipitation over mountains and plains.');
    go('precipitation', () => { V.isRaining = true; });
  });

  ctx.button('runoff to sea', () => {
    if (AT !== 'precipitation' && AT !== 'runoff' && AT !== 'groundwater') {
      return ctx.no('Water on the land drains via rivers or baseflow back to the sea.');
    }
    if (AT === 'precipitation') {
      ctx.say('Precipitation divides into surface runoff and groundwater infiltration.');
      go('runoff');
    } else if (AT === 'runoff') {
      ctx.say('River discharge reaches oceanic delta.');
      go('ocean', () => { CYCLE_COUNT++; V.isCondensed = false; V.isRaining = false; });
    } else {
      ctx.say('Subterranean aquifer baseflow slowly seeps into continental shelf ocean.');
      go('ocean', () => { CYCLE_COUNT++; V.isCondensed = false; V.isRaining = false; });
    }
  });

  ctx.hint('Click event buttons or use Play All to trace the water cycle through atmosphere, land and ocean.');
  redraw();

  const STORY = ['ocean', 'evaporation', 'clouds', 'precipitation', 'runoff', 'ocean'];
  let si = 0;

  return {
    goto(id) {
      AT = id;
      ctx.say(`${NAMES[id]}: ${NOTES[id]}`);
      redraw();
    },
    tick(t) {
      // idle animation can be added here if needed
    },
    story: STORY,
  };
}
