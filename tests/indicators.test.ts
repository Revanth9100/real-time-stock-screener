import { describe,it,expect } from 'vitest';
import { calculateSMA,calculateRSI } from '../lib/indicators';
describe('indicators',()=>{it('calculates SMA',()=>expect(calculateSMA([10,12,14,16,18],5)[4]).toBe(14));it('returns undefined before RSI period',()=>expect(calculateRSI([10,11,12],14)[2]).toBeUndefined())});
