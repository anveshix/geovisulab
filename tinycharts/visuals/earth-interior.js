// Earth's Internal Concentric Shells & Seismic Discontinuities (Exploded Cutaway)
// NCERT Class XI Fundamentals of Physical Geography - Chapter 3
const ABOUT = 'concentric layers of the Earth, from crust to core, with all 4 seismic discontinuities';
const G = 68;

// [id, title, note, height, radius, side_color, top_color, depthKm]
const LAYERS = [
  ['inner_core', 'Inner Core (आंतरिक क्रोड)', '5,150 - 6,371 km · Solid crystalline NIFE under 3.6 million atm pressure · Density 13.0 g/cm³', 36, 44, '#d8a23c', '#f5c866', 6371],
  ['lehmann', 'Lehmann Discontinuity (लेहमैन असांतत्य)', '~5,150 km · Boundary between liquid outer core and solid inner core · P-wave velocity jumps from 10.3 to 11.2 km/s', 8, 54, '#e3c77a', '#fdf3cb', 5150],
  ['outer_core', 'Outer Core (बाह्य क्रोड)', '2,900 - 5,150 km · Molten iron-nickel liquid · Convection generates Earth magnetic dynamo · Transverse S-waves blocked', 44, 70, '#b5483b', '#d26a5d', 2900],
  ['gutenberg', 'Gutenberg Discontinuity (गुटेनबर्ग असांतत्य)', '~2,900 km · Core-Mantle boundary · P-wave speed drops sharply; S-waves vanish completely (causes S-wave shadow zone 105°-180°)', 8, 80, '#c8836b', '#de9f8a', 2900],
  ['lower_mantle', 'Lower Mantle / Mesosphere (निचला मैंटल)', '700 - 2,900 km · Solid high-density magnesium-iron silicates (bridgmanite) · Density 4.5 to 5.7 g/cm³', 48, 92, '#8a6a4f', '#a88566', 700],
  ['repetti', 'Repetti Discontinuity (रेपेती असांतत्य)', '~700 km · Transition zone separating asthenosphere/upper mantle from dense lower mantle', 8, 102, '#cdb68e', '#e4d3b4', 700],
  ['asthenosphere', 'Asthenosphere (दुर्बलता मंडल)', '100 - 400 km · Highly viscous, ductile, mechanically weak plastic zone · Prime source of magma during volcanism', 32, 112, '#8fae84', '#b1cbb0', 100],
  ['moho', 'Mohorovičić Discontinuity (मोहो असांतत्य)', '~35 km (5-10 km oceanic, 30-70 km continental) · Base of crust; P-wave velocity jumps from 6.0 to 8.1 km/s', 8, 120, '#b9bfc9', '#d8dde4', 35],
  ['crust', 'Lithospheric Crust (भूपर्पटी)', '0 - 35 km · Oceanic SIMA (basaltic, 2.7 g/cm³) & Continental SIAL (granitic, 3.0 g/cm³) supporting landforms and oceans', 24, 126, '#5f7db5', '#8ea6c8', 0],
];

const IDS = LAYERS.map(l => l[0]);
const Z0 = []; { let z = 40; for (const l of LAYERS) { Z0.push(z); z += l[3] + G; } }
const NAMES = Object.fromEntries(LAYERS.map(l => [l[0], l[1]]));
const NOTES = Object.fromEntries(LAYERS.map(l => [l[0], l[2]]));

let AT = 'crust';
const RISE = 18;
const K = 1.2247449, Q = 0.7071068;
const zOf = i => Z0[i] + (IDS[i] === AT ? RISE : 0);

function ellipse(cx, cy, r, attrs) {
  out.push(`<ellipse cx="${n1(cx)}" cy="${n1(cy)}" rx="${n1(r * K)}" ry="${n1(r * Q)}" ${attrs}/>`);
}

function layer(i) {
  const [id, , , h, r, side, topc] = LAYERS[i];
  const z = zOf(i), [cx, cy] = P(0, 0, z);
  cyl(0, 0, z, r, h, side, { cap: topc });

  // Discontinuity indicator rings
  if (['lehmann', 'gutenberg', 'repetti', 'moho'].includes(id)) {
    ellipse(cx, cy - h / 2, r * 1.08, 'fill="none" stroke="#b5483b" stroke-width="1.8" stroke-dasharray="4 3"');
  }

  // Crust features: mini continents & oceans on top
  if (id === 'crust') {
    ellipse(cx - 24, cy - h - 4, 32, 'fill="#8fae84" opacity=".8"');
    ellipse(cx + 28, cy - h + 6, 26, 'fill="#8fae84" opacity=".8"');
    out.push(`<text x="${n1(cx)}" y="${n1(cy - h - 10)}" text-anchor="middle" font-size="12" class="cap" fill="${INK}">SIAL / SIMA RELIEF</text>`);
  }
}

export function make(ctx) {
  function redraw() {
    begin(42);
    OX = 700; OY = 1200;

    title('NCERT CLASS XI PHYSICAL GEOGRAPHY · CH 3', "Earth's Internal Shells & Discontinuities");
    subtitle('Exploded Cutaway from Continental Crust to Solid NIFE Core with Seismic Boundaries');

    // Central plumb line along Earth's radial axis
    const [topX, topY] = P(0, 0, Z0[Z0.length - 1] + 80);
    const [botX, botY] = P(0, 0, 0);
    dash([topX, topY], [botX, botY], '#a89f92', 5, 5, 1.2);

    // Draw all concentric layers
    for (let i = 0; i < LAYERS.length; i++) {
      const [id, name, note, h, r] = LAYERS[i];
      const z = zOf(i), [cx, cy] = P(0, 0, z);

      group(`data-state="${id}" class="${AT === id ? 'lit' : ''}"`, () => {
        layer(i);

        if (AT === id) {
          ellipse(cx, cy - h / 2, r * 1.22, `fill="none" stroke="${RED}" stroke-width="2.5" class="on"`);
        }

        // Callout label on the right
        const [lx, ly] = [cx + r * K + 40, cy - h / 2];
        line([[cx + r * K + 4, cy - h / 2], [lx, ly], [lx + 180, ly]], { w: 1, col: AT === id ? RED : '#8e96a3' });
        out.push(`<text x="${n1(lx + 6)}" y="${n1(ly - 6)}" class="tt" font-size="14" fill="${AT === id ? RED : INK}">${name.split(' (')[0]}</text>`);
        out.push(`<text x="${n1(lx + 6)}" y="${n1(ly + 14)}" class="it" font-size="11" fill="#5a5652">${note.split(' · ')[0]}</text>`);
      });
    }

    status(NAMES[AT], NOTES[AT]);
    footnote('NCERT Subject Code 029 Standard · Mohorovičić (35km), Repetti (700km), Gutenberg (2900km), Lehmann (5150km) Discontinuities · P-wave Shadow: 105°-145°, S-wave Shadow: 105°-180°');
    finish();
  }

  ctx.button('descend probe', () => {
    const idx = IDS.indexOf(AT);
    if (idx === 0) return ctx.no('You have reached the deepest center of the Earth at 6,371 km (Solid Inner Core).');
    const next = IDS[idx - 1];
    AT = next;
    ctx.say(`Descending inward: passing into ${NAMES[next]}.`);
    redraw();
  });

  ctx.button('ascend probe', () => {
    const idx = IDS.indexOf(AT);
    if (idx === IDS.length - 1) return ctx.no('You are at the surface crust (0 km).');
    const next = IDS[idx + 1];
    AT = next;
    ctx.say(`Ascending outward: passing into ${NAMES[next]}.`);
    redraw();
  });

  ctx.button('surface crust', () => {
    AT = 'crust';
    ctx.say('Returned to surface crust (0-35 km).');
    redraw();
  });

  ctx.button('inner core', () => {
    AT = 'inner_core';
    ctx.say('Jumped to Earth center at 6,371 km (Solid Inner Core).');
    redraw();
  });

  ctx.hint('Click Descend/Ascend or choose any layer to inspect seismic velocity jumps and physical state.');
  redraw();

  return {
    goto(id) {
      AT = id;
      ctx.say(`${NAMES[id]}: ${NOTES[id]}`);
      redraw();
    },
    tick() {},
    story: ['crust', 'moho', 'asthenosphere', 'repetti', 'lower_mantle', 'gutenberg', 'outer_core', 'lehmann', 'inner_core'],
  };
}
