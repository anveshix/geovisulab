// Global Heat Budget of the Earth (100-Unit Thermodynamic Equilibrium Sankey)
// NCERT Class XI Fundamentals of Physical Geography - Chapter 9
const ABOUT = 'where 100 incoming solar units go: albedo, absorption, terrestrial re-radiation and space equilibrium';

const STAGES = [
  ['incoming_insolation', 'Incoming Solar Insolation (आगामी सौर विकिरण)', '100 Units · 100% of solar energy incident at the outer limit of atmosphere', [300, 480], '#e3c77a'],
  ['albedo_reflection', "Earth's Albedo (पृथ्वी का ऐल्बीडो)", '35 Units · 27 reflected by cloud tops + 6 scattered by dust/gas + 2 reflected by snow/ice', [580, 240], '#dbe8f5'],
  ['atmosphere_absorption', 'Atmosphere Direct Absorption (वायुमंडलीय अवशोषण)', '14 Units · Absorbed directly by ozone, water vapor, and aerosols in troposphere/stratosphere', [600, 480], '#cfd0e6'],
  ['surface_absorption', "Earth's Surface Absorption (धरातलीय अवशोषण)", '51 Units · 17 units received as direct solar beam + 34 units received as diffuse sky radiation', [600, 720], '#b9cba8'],
  ['terrestrial_emission', 'Terrestrial Longwave Radiation (भौम विकिरण)', '51 Units leaving surface · 17 radiated directly to space + 34 absorbed by atmosphere (23 latent + 9 convection + 2 direct)', [900, 680], '#c8836b'],
  ['atmosphere_reradiation', 'Atmosphere Total Space Emission (वायुमंडलीय विकिरण)', '48 Units emitted to space · 14 solar units + 34 terrestrial units absorbed', [920, 440], '#8ea6c8'],
  ['space_equilibrium', 'Space Radiative Balance (अंतरिक्षीय संतुलन)', '100 Units · Exactly 35 (albedo) + 17 (surface direct) + 48 (atmosphere) = 100 units returned to space', [1180, 480], '#5f7db5'],
];

const IDS = STAGES.map(s => s[0]);
const NAMES = Object.fromEntries(STAGES.map(s => [s[0], s[1]]));
const NOTES = Object.fromEntries(STAGES.map(s => [s[0], s[2]]));

let AT = 'incoming_insolation';

export function make(ctx) {
  function redraw() {
    begin(99);
    OX = 700; OY = 600;

    title('NCERT CLASS XI PHYSICAL GEOGRAPHY · CH 9', 'Global Heat Budget of the Earth');
    subtitle('Thermodynamic 100-Unit Balance between Solar Shortwave & Terrestrial Longwave Radiation');

    // Draw Sankey ribbon paths connecting stages
    // Flow 1: 100 solar -> 35 albedo
    line([[300, 480], [420, 360], [580, 240]], { w: 14, col: '#dbe8f5', curve: true });
    // Flow 2: 100 solar -> 14 atmosphere
    line([[300, 480], [450, 480], [600, 480]], { w: 8, col: '#cfd0e6', curve: true });
    // Flow 3: 100 solar -> 51 surface
    line([[300, 480], [420, 600], [600, 720]], { w: 20, col: '#b9cba8', curve: true });
    // Flow 4: 51 surface -> 17 direct space
    line([[600, 720], [800, 800], [1050, 600], [1180, 480]], { w: 9, col: '#c8836b', curve: true });
    // Flow 5: 51 surface -> 34 atmosphere
    line([[600, 720], [750, 580], [920, 440]], { w: 14, col: '#de9f8a', curve: true });
    // Flow 6: atmosphere (14+34 = 48) -> space
    line([[600, 480], [750, 460], [920, 440], [1050, 460], [1180, 480]], { w: 18, col: '#8ea6c8', curve: true });
    // Flow 7: 35 albedo -> space
    line([[580, 240], [880, 240], [1180, 480]], { w: 14, col: '#dbe8f5', curve: true });

    // Draw stage nodes
    STAGES.forEach(([id, name, note, [x, y], col]) => {
      const isLit = AT === id;
      group(`data-state="${id}" class="${isLit ? 'lit' : ''}"`, () => {
        // Node box
        const w = 180, h = 80;
        out.push(`<rect x="${x - w/2}" y="${y - h/2}" width="${w}" height="${h}" rx="12" fill="${col}" stroke="${INK}" stroke-width="${isLit ? '2.5' : '1.2'}"/>`);
        if (isLit) {
          out.push(`<rect x="${x - w/2 - 6}" y="${y - h/2 - 6}" width="${w + 12}" height="${h + 12}" rx="16" fill="none" stroke="${RED}" stroke-width="2.5" stroke-dasharray="6 4" class="on"/>`);
        }

        // Units badge
        const units = note.split(' Units')[0];
        out.push(`<circle cx="${x - w/2 + 24}" cy="${y - h/2 + 24}" r="16" fill="${INK}"/>`);
        out.push(`<text x="${x - w/2 + 24}" y="${y - h/2 + 29}" text-anchor="middle" font-size="12" font-family="'DM Sans', sans-serif" font-weight="bold" fill="#ffffff">${units}</text>`);

        // Text titles inside node
        const parts = name.split(' (');
        out.push(`<text x="${x - w/2 + 48}" y="${y - h/2 + 28}" font-size="12" class="tt" fill="${INK}">${parts[0].slice(0, 18)}</text>`);
        if (parts[1]) {
          out.push(`<text x="${x - w/2 + 48}" y="${y - h/2 + 44}" font-size="10" class="it" fill="#4a4642">(${parts[1]}</text>`);
        }
        out.push(`<text x="${x}" y="${y + 24}" text-anchor="middle" font-size="10" class="it" fill="#2b2a28">${note.split(' · ')[1]?.slice(0, 32) || ''}</text>`);
      });
    });

    status(NAMES[AT], NOTES[AT]);
    footnote('NCERT Subject Code 029 Standard · Perfect Thermodynamic Equilibrium: 35 (Albedo) + 14 (Atmosphere) + 51 (Surface) = 100 In; 35 (Albedo) + 17 (Direct Surface) + 48 (Atmosphere) = 100 Out');
    finish();
  }

  ctx.button('100 insolation', () => {
    AT = 'incoming_insolation';
    ctx.say('100 solar shortwave units incident at top of atmosphere.');
    redraw();
  });

  ctx.button('35 albedo', () => {
    AT = 'albedo_reflection';
    ctx.say('35 units reflected back into space (27 clouds, 6 scattering, 2 snow/ice).');
    redraw();
  });

  ctx.button('51 surface', () => {
    AT = 'surface_absorption';
    ctx.say('51 units absorbed by Earth surface (17 direct insolation + 34 diffuse sky radiation).');
    redraw();
  });

  ctx.button('100 space balance', () => {
    AT = 'space_equilibrium';
    ctx.say('Exactly 100 units returned to space: zero net heating or cooling of the planet.');
    redraw();
  });

  ctx.hint('Click radiation stages to follow the 100 solar units through reflection, absorption and longwave re-radiation.');
  redraw();

  return {
    goto(id) {
      AT = id;
      ctx.say(`${NAMES[id]}: ${NOTES[id]}`);
      redraw();
    },
    tick() {},
    story: ['incoming_insolation', 'albedo_reflection', 'atmosphere_absorption', 'surface_absorption', 'terrestrial_emission', 'atmosphere_reradiation', 'space_equilibrium'],
  };
}
