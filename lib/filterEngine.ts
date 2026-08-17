import type { Stock } from '@/types/stock';
export type FilterOperator = 'gte' | 'lte' | 'between' | 'eq' | 'in';
export interface FilterConfig { id: string; field: keyof Stock; operator: FilterOperator; value: number | string | boolean | [number, number] | string[]; group?: 'AND' | 'OR'; }
export interface FilterGroup { type: 'AND' | 'OR'; children: (FilterGroup | FilterConfig)[]; }
function testFilter(stock: Stock, f: FilterConfig): boolean { const actual=stock[f.field]; switch(f.operator){case 'gte':return Number(actual)>=Number(f.value);case 'lte':return Number(actual)<=Number(f.value);case 'between':{const[a,b]=f.value as [number,number];return Number(actual)>=a&&Number(actual)<=b;}case 'eq':return actual===f.value;case 'in':return (f.value as string[]).includes(String(actual));} }
export function evaluateGroup(stock:Stock,node:FilterGroup|FilterConfig):boolean{if('field' in node)return testFilter(stock,node);return node.type==='AND'?node.children.every(c=>evaluateGroup(stock,c)):node.children.some(c=>evaluateGroup(stock,c));}
export function filterStocks(stocks: Stock[], filters: FilterConfig[]): Stock[] { if(!filters.length)return stocks;const ordered=[...filters].sort((a,b)=>(a.operator==='between'?-1:0)-(b.operator==='between'?-1:0));return stocks.filter(stock=>ordered.every(f=>testFilter(stock,f))); }
export function filterStocksByAst(stocks:Stock[],root:FilterGroup){return stocks.filter(stock=>evaluateGroup(stock,root));}
export function sortStocks(stocks: Stock[], field: keyof Stock, direction: 'asc' | 'desc') { return [...stocks].sort((a,b)=>{const av=a[field] as any,bv=b[field] as any;if(av===bv)return 0;return(av>bv?1:-1)*(direction==='asc'?1:-1)}); }
