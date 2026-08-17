import type { OHLCV, Sector, Stock } from '@/types/stock';

const sectors: Sector[] = ['IT','Banking','Pharma','Auto','FMCG','Metal','Energy','Realty','Telecom','Infrastructure','Media'];
const industries: Record<Sector, string[]> = {
  IT: ['Software','IT Services','Semiconductors'], Banking: ['Private Bank','Public Bank','NBFC'], Pharma: ['Pharmaceuticals','Biotech'],
  Auto: ['Automobiles','Auto Components'], FMCG: ['Consumer Goods','Food Products'], Metal: ['Steel','Aluminium','Mining'],
  Energy: ['Oil & Gas','Renewables','Power'], Realty: ['Real Estate','REIT'], Telecom: ['Telecom Services'],
  Infrastructure: ['Construction','Engineering'], Media: ['Entertainment','Broadcasting']
};
const prefixes = ['Nova','Apex','Vertex','Orbit','Zenith','Pioneer','Prime','Summit','Matrix','Quantum','Delta','Blue','Green','Trident','Sterling','Crest','Argo','Vega','Atlas','Eagle'];
const suffixes = ['Tech','Systems','Industries','Holdings','Labs','Finance','Motors','Pharma','Energy','Networks','Infra','Foods'];

export function seededRandom(seed: number) {
  let s = seed >>> 0;
  return () => { s = (1664525 * s + 1013904223) >>> 0; return s / 4294967296; };
}

export function generateMockStocks(count = 5000): Stock[] {
  const rand = seededRandom(42);
  const now = Date.now();
  return Array.from({ length: count }, (_, i) => {
    const sector = sectors[i % sectors.length];
    const price = +(25 + rand() * 4975).toFixed(2);
    const pe = +(-10 + rand() * 80).toFixed(2);
    const marketCap = Math.round(100 + rand() * 4999900);
    const week52Low = +(price * (0.7 + rand() * 0.2)).toFixed(2);
    const week52High = +(price * (1.05 + rand() * 0.55)).toFixed(2);
    const symbol = `${String.fromCharCode(65 + (i % 26))}${String.fromCharCode(65 + ((i * 7) % 26))}${String.fromCharCode(65 + ((i * 13) % 26))}${String(i + 1).padStart(3, '0')}`;
    return {
      id: i + 1, symbol, companyName: `${prefixes[i % prefixes.length]} ${suffixes[(i * 3) % suffixes.length]}`,
      sector, industry: industries[sector][i % industries[sector].length],
      marketCap, marketCapCategory: marketCap > 3000000 ? 'Large Cap' : marketCap > 1000000 ? 'Mid Cap' : marketCap > 250000 ? 'Small Cap' : 'Micro Cap',
      pe, pb: +(0.4 + rand() * 15).toFixed(2), dividendYield: +(rand() * 12).toFixed(2), eps: +(-20 + rand() * 500).toFixed(2),
      roe: +(-15 + rand() * 45).toFixed(2), roce: +(-10 + rand() * 50).toFixed(2), debtToEquity: +(rand() * 5).toFixed(2), currentRatio: +(0.4 + rand() * 4).toFixed(2),
      promoterHolding: +(20 + rand() * 75).toFixed(2), revenueGrowth: +(-20 + rand() * 70).toFixed(2), profitGrowth: +(-30 + rand() * 120).toFixed(2),
      lastPrice: price, week52High, week52Low, averageVolume20D: Math.round(10000 + rand() * 5000000), beta: +(-0.5 + rand() * 3.5).toFixed(2),
      dayChange: +(-8 + rand() * 16).toFixed(2), rsi: +(15 + rand() * 70).toFixed(2),
      macdSignal: rand() > 0.65 ? 'Bullish Crossover' : rand() < 0.25 ? 'Bearish Crossover' : 'Neutral',
      priceVsSma50: rand() > 0.5 ? 'Above' : 'Below', priceVsSma200: rand() > 0.48 ? 'Above' : 'Below',
      bollingerPosition: rand() > 0.9 ? 'Above Upper' : rand() < 0.1 ? 'Below Lower' : 'Within Bands', atr: +(price * (0.005 + rand() * 0.05)).toFixed(2),
      volumeVs20D: rand() > 0.92 ? '3x Above' : rand() > 0.8 ? '2x Above' : rand() > 0.45 ? 'Above Average' : 'Below Average',
      indexMembership: ['NIFTY 50','NIFTY Next 50','NIFTY Midcap 100','NIFTY Smallcap 250','BSE Sensex'].filter(() => rand() > 0.65),
      watchlist: i < 12, recentlyUpdated: false, updatedAt: now
    };
  });
}

export function generateHistory(stock: Stock, days = 252): OHLCV[] {
  const rand = seededRandom(stock.id * 97);
  let close = stock.lastPrice * (0.65 + rand() * 0.2);
  const start = Math.floor(Date.now() / 86400000) - days;
  return Array.from({ length: days }, (_, i) => {
    const open = close;
    const change = (rand() - 0.48) * 0.06;
    close = Math.max(1, close * (1 + change));
    const high = Math.max(open, close) * (1 + rand() * 0.025);
    const low = Math.min(open, close) * (1 - rand() * 0.025);
    return { time: (start + i) * 86400, open, high, low, close, volume: Math.round(50000 + rand() * 1000000) };
  });
}
