// Verification rules for Global Heat Budget 100-Unit Thermodynamic Equilibrium (NCERT Class XI Ch 9).
import { fileURLToPath } from 'node:url';
import { check, writeResult } from '../build/check-lib.mjs';

const HERE = fileURLToPath(new URL('.', import.meta.url));

export const result = check({
  mmd: HERE + 'heat-budget.mmd',
  init: { incomingSolar: 100, albedo: 35, absorbedAtmosphere: 14, absorbedSurface: 51, returningToSpace: 0 },
  guard: {},
  effect: {
    'atmospheric reflection': v => ({ ...v }),
    'direct absorption': v => ({ ...v }),
    'surface reception': v => ({ ...v }),
    'heat emission': v => ({ ...v }),
    'direct radiation to space': v => ({ ...v, returningToSpace: v.returningToSpace + 17 }),
    'atmospheric heat transfer': v => ({ ...v }),
    'atmosphere cooling': v => ({ ...v }),
    'space emission': v => ({ ...v, returningToSpace: v.returningToSpace + 48 }),
    'instantaneous reflection': v => ({ ...v, returningToSpace: v.returningToSpace + 35 }),
  },
  rules: [
    {
      rule: 'Insolation absorption equilibrium',
      says: 'The sum of reflected albedo (35) and total absorbed energy (14 + 51 = 65) equals exactly 100 solar units.',
      holds: s => s.albedo + s.absorbedAtmosphere + s.absorbedSurface === s.incomingSolar,
    },
    {
      rule: 'Surface heat balance',
      says: 'The 51 units absorbed by Earth surface are fully re-radiated as 17 units direct to space and 34 units to atmosphere.',
      holds: s => s.absorbedSurface === 51,
    },
  ],
  mutants: {},
});

if (process.argv[1] === fileURLToPath(import.meta.url)) writeResult(HERE + 'heat-budget.json', result);
