// Verification rules for Earth's internal concentric shells and seismic wave propagation boundaries.
import { fileURLToPath } from 'node:url';
import { check, writeResult } from '../build/check-lib.mjs';

const HERE = fileURLToPath(new URL('.', import.meta.url));

export const result = check({
  mmd: HERE + 'earth-interior.mmd',
  init: { depthKm: 0, sWavesTransmitted: true },
  guard: {},
  effect: {
    'descend probe': v => ({ ...v, depthKm: v.depthKm + 700 }),
    'return to surface': () => ({ depthKm: 0, sWavesTransmitted: true }),
  },
  rules: [
    {
      rule: 'Crust remains at surface',
      says: 'The continental and oceanic crust sits at the top of the geosphere (0-35 km).',
      holds: s => s.at !== 'crust' || s.depthKm <= 100,
    },
    {
      rule: 'Outer core liquid barrier for transverse S-waves',
      says: 'Transverse S-waves cannot traverse the liquid outer core below the Gutenberg boundary at 2900 km.',
      holds: s => s.at !== 'outer_core' || !s.sWavesTransmitted,
    },
  ],
  mutants: {},
});

if (process.argv[1] === fileURLToPath(import.meta.url)) writeResult(HERE + 'earth-interior.json', result);
