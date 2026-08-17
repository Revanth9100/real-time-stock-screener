import { describe,it,expect } from 'vitest';
import { filterStocks } from '../lib/filterEngine';
import { generateMockStocks } from '../lib/mockData';
describe('filter engine',()=>{it('filters 5000 records within target on typical hardware',()=>{const stocks=generateMockStocks(5000);const t=performance.now();const result=filterStocks(stocks,[{id:'cap',field:'marketCap',operator:'gte',value:1000000},{id:'pe',field:'pe',operator:'lte',value:30},{id:'sector',field:'sector',operator:'in',value:['IT','Banking']}]);expect(performance.now()-t).toBeLessThan(200);expect(result.length).toBeGreaterThan(0)})});
