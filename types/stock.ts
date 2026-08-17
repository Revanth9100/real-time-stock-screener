export type Sector = 'IT' | 'Banking' | 'Pharma' | 'Auto' | 'FMCG' | 'Metal' | 'Energy' | 'Realty' | 'Telecom' | 'Infrastructure' | 'Media';

export interface Stock {
  id: number;
  symbol: string;
  companyName: string;
  sector: Sector;
  industry: string;
  marketCap: number;
  marketCapCategory: 'Large Cap' | 'Mid Cap' | 'Small Cap' | 'Micro Cap';
  pe: number;
  pb: number;
  dividendYield: number;
  eps: number;
  roe: number;
  roce: number;
  debtToEquity: number;
  currentRatio: number;
  promoterHolding: number;
  revenueGrowth: number;
  profitGrowth: number;
  lastPrice: number;
  week52High: number;
  week52Low: number;
  averageVolume20D: number;
  beta: number;
  dayChange: number;
  rsi: number;
  macdSignal: 'Bullish Crossover' | 'Bearish Crossover' | 'Neutral';
  priceVsSma50: 'Above' | 'Below';
  priceVsSma200: 'Above' | 'Below';
  bollingerPosition: 'Above Upper' | 'Within Bands' | 'Below Lower';
  atr: number;
  volumeVs20D: 'Above Average' | 'Below Average' | '2x Above' | '3x Above';
  indexMembership: string[];
  watchlist: boolean;
  recentlyUpdated: boolean;
  updatedAt: number;
}

export interface OHLCV {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface PriceUpdate {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  timestamp: number;
}
