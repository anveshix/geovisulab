// The Hydrological Cycle rules: verification of water balance and continuous mass conservation.
import { fileURLToPath } from 'node:url';
import { check, writeResult } from '../build/check-lib.mjs';

const HERE = fileURLToPath(new URL('.', import.meta.url));

export const result = check({
  mmd: HERE + 'hydrological-cycle.mmd',
  init: { moistureVolume: 100, isCondensed: false, isRaining: false },
  guard: {
    'condensation nuclei active': v => v.isCondensed,
    'overland flow': v => v.isRaining,
    'permeable strata': v => v.isRaining,
  },
  effect: {
    'solar insolation': v => ({ ...v, isCondensed: false, isRaining: false }),
    'adiabatic cooling': v => ({ ...v, isCondensed: true }),
    'droplet coalescing': v => ({ ...v, isRaining: true }),
    'discharge to sea': v => ({ ...v, isCondensed: false, isRaining: false }),
    'baseflow seepage': v => ({ ...v, isCondensed: false, isRaining: false }),
    'cloud dispersal': v => ({ ...v, isCondensed: false, isRaining: false }),
  },
  rules: [
    {
      rule: 'Continuous water conservation',
      says: 'The total global volume of water remains constant across atmospheric, oceanic and terrestrial phases.',
      holds: s => s.moistureVolume === 100,
    },
    {
      rule: 'Precipitation requires prior condensation',
      says: 'Liquid and solid precipitation cannot occur without water vapor first reaching dew point and condensing.',
      holds: s => s.at !== 'precipitation' || s.isCondensed,
    },
    {
      rule: 'Runoff and baseflow return to the global ocean',
      says: 'Both overland river flow and unconfined groundwater seepage eventually discharge into the marine basin.',
      holds: s => (s.at !== 'runoff' && s.at !== 'groundwater') || s.isRaining,
    },
  ],
  mutants: {
    'condensation nuclei active': true,
    'overland flow': true,
    'permeable strata': true,
  },
});

if (process.argv[1] === fileURLToPath(import.meta.url)) writeResult(HERE + 'hydrological-cycle.json', result);
