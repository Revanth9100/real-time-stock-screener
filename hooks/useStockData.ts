'use client';
import { useQuery } from '@tanstack/react-query';
import type { Stock } from '@/types/stock';
export function useStockData(){ return useQuery<Stock[]>({queryKey:['stocks'], queryFn:async()=>{const r=await fetch('/api/stocks'); if(!r.ok) throw new Error('Failed to load stocks'); const j=await r.json(); return j.data;}, staleTime:300000}); }
