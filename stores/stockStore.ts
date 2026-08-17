'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { PriceUpdate } from '@/types/stock';
import type { FilterConfig } from '@/lib/filterEngine';
interface Store { activeFilters: FilterConfig[]; sortConfig: { field: any; direction: 'asc'|'desc' }; selectedSymbol: string|null; livePrices: Map<string, PriceUpdate>; watchlist: Set<string>; connection: 'connecting'|'open'|'closed'; addFilter: (f:FilterConfig)=>void; removeFilter:(id:string)=>void; clearFilters:()=>void; setSort:(field:any)=>void; setSelected:(s:string|null)=>void; batchUpdatePrices:(updates: Map<string,PriceUpdate>)=>void; toggleWatchlist:(s:string)=>void; setConnection:(c:Store['connection'])=>void; }
export const useStockStore = create<Store>()(persist((set) => ({
  activeFilters: [], sortConfig: { field:'marketCap', direction:'desc' }, selectedSymbol:null, livePrices:new Map(), watchlist:new Set(), connection:'connecting',
  addFilter:f=>set(s=>({activeFilters:[...s.activeFilters.filter(x=>x.id!==f.id),f]})), removeFilter:id=>set(s=>({activeFilters:s.activeFilters.filter(f=>f.id!==id)})), clearFilters:()=>set({activeFilters:[]}),
  setSort:field=>set(s=>({sortConfig:{field,direction:s.sortConfig.field===field&&s.sortConfig.direction==='asc'?'desc':'asc'}})), setSelected:selectedSymbol=>set({selectedSymbol}),
  batchUpdatePrices:updates=>set(s=>{const next=new Map(s.livePrices); updates.forEach((v,k)=>next.set(k,v)); return {livePrices:next};}), toggleWatchlist:s=>set(state=>{const w=new Set(state.watchlist); w.has(s)?w.delete(s):w.add(s); return {watchlist:w};}), setConnection:connection=>set({connection})
}), {name:'stock-screener', partialize:s=>({watchlist:s.watchlist})}));
