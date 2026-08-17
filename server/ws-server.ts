import { WebSocketServer } from 'ws';
const symbols=Array.from({length:5000},(_,i)=>`${String.fromCharCode(65+i%26)}${String.fromCharCode(65+(i*7)%26)}${String.fromCharCode(65+(i*13)%26)}${String(i+1).padStart(3,'0')}`);
const prices=new Map(symbols.map((s,i)=>[s,25+(i*7919)%4975]));
const wss=new WebSocketServer({port:3001});
console.log('WebSocket simulator running on ws://localhost:3001');
setInterval(()=>{for(const ws of wss.clients){if(ws.readyState!==1)continue;const count=Math.min(150, symbols.length);for(let i=0;i<count;i++){const symbol=symbols[Math.floor(Math.random()*symbols.length)];const old=prices.get(symbol)!;const next=Math.max(.1,old*(1+(Math.random()-.5)*.002));prices.set(symbol,next);const change=next-old;ws.send(JSON.stringify({symbol,price:next,change,changePercent:change/old*100,timestamp:Date.now()}));}}},250);
