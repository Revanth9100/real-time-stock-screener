'use client';
import { useCallback, useEffect, useRef } from 'react';
import { useStockStore } from '@/stores/stockStore';
import type { PriceUpdate } from '@/types/stock';
const delays=[1000,2000,4000,8000,16000];
export function useRealtimeUpdates(){
  const wsRef=useRef<WebSocket|null>(null); const attempt=useRef(0); const pending=useRef<Map<string,PriceUpdate>>(new Map()); const raf=useRef<number|null>(null);
  const batch=useStockStore(s=>s.batchUpdatePrices), setConnection=useStockStore(s=>s.setConnection);
  const flush=useCallback(()=>{if(pending.current.size) {batch(new Map(pending.current)); pending.current.clear();} raf.current=null;},[batch]);
  const connect=useCallback(()=>{setConnection('connecting'); const ws=new WebSocket(process.env.NEXT_PUBLIC_WS_URL||'ws://localhost:3001'); ws.onopen=()=>{attempt.current=0;setConnection('open')}; ws.onmessage=e=>{const d=JSON.parse(e.data) as PriceUpdate;pending.current.set(d.symbol,d);if(!raf.current)raf.current=requestAnimationFrame(flush)};ws.onclose=()=>{setConnection('closed');const d=delays[Math.min(attempt.current,delays.length-1)];attempt.current++;setTimeout(connect,d)};ws.onerror=()=>ws.close();wsRef.current=ws;},[flush,setConnection]);
  useEffect(()=>{connect();return()=>{wsRef.current?.close();if(raf.current)cancelAnimationFrame(raf.current)}},[connect]);
}
