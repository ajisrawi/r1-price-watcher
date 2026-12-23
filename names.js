'use strict';
// Kraken lists tickers only, so names for the well-known ones live here.
const NAMES = {
  AAPL: 'Apple', ABBV: 'AbbVie', ABT: 'Abbott', ACN: 'Accenture', ADBE: 'Adobe', AMAT: 'Applied Materials', AMD: 'AMD', AMZN: 'Amazon', ANET: 'Arista Networks',
  APLD: 'Applied Digital', APP: 'AppLovin', ARM: 'Arm', ASML: 'ASML', ASTS: 'AST SpaceMobile', AVGO: 'Broadcom', AZN: 'AstraZeneca', BAC: 'Bank of America', BE: 'Bloom Energy',
  'BRK.B': 'Berkshire Hathaway', CEG: 'Constellation Energy', CLSK: 'CleanSpark', CMCSA: 'Comcast', COIN: 'Coinbase', CRCL: 'Circle', CRM: 'Salesforce', CRWD: 'CrowdStrike', CRWV: 'CoreWeave',
  CSCO: 'Cisco', CVX: 'Chevron', DELL: 'Dell', DHR: 'Danaher', GEV: 'GE Vernova', GLD: 'Gold ETF', GLXY: 'Galaxy Digital', GME: 'GameStop', GOOGL: 'Alphabet (Google)', GS: 'Goldman Sachs',
  HIMS: 'Hims & Hers', HON: 'Honeywell', HOOD: 'Robinhood', IBM: 'IBM', INTC: 'Intel', IREN: 'IREN', IWM: 'Russell 2000 ETF', JNJ: 'Johnson & Johnson', JPM: 'JPMorgan Chase', KLAC: 'KLA',
  KO: 'Coca-Cola', LIN: 'Linde', LLY: 'Eli Lilly', LRCX: 'Lam Research', MARA: 'MARA', MCD: "McDonald's", MDT: 'Medtronic', META: 'Meta (Facebook)', MRK: 'Merck', MRNA: 'Moderna', MRVL: 'Marvell',
  MSFT: 'Microsoft', MSTR: 'Strategy (MicroStrategy)', MU: 'Micron', NBIS: 'Nebius', NET: 'Cloudflare', NFLX: 'Netflix', NVDA: 'NVIDIA', NVO: 'Novo Nordisk', OKLO: 'Oklo', OPEN: 'Opendoor', ORCL: 'Oracle',
  PANW: 'Palo Alto Networks', PEP: 'PepsiCo', PFE: 'Pfizer', PG: 'Procter & Gamble', PLTR: 'Palantir', PM: 'Philip Morris', PYPL: 'PayPal', QQQ: 'Nasdaq 100 ETF', RBLX: 'Roblox', RIOT: 'Riot Platforms',
  SLV: 'Silver ETF', SMCI: 'Supermicro', SMH: 'Semiconductor ETF', SNDK: 'SanDisk', SPCE: 'Virgin Galactic', SPY: 'S&P 500 ETF', TMO: 'Thermo Fisher', TMUS: 'T-Mobile', TQQQ: 'Nasdaq 100 3x ETF',
  TSLA: 'Tesla', TSM: 'TSMC', UBER: 'Uber', UNH: 'UnitedHealth', V: 'Visa', VOO: 'Vanguard S&P 500 ETF', VRT: 'Vertiv', VT: 'Vanguard World ETF', VTI: 'Vanguard Total Market ETF', VUG: 'Vanguard Growth ETF',
  WBD: 'Warner Bros. Discovery', WEN: "Wendy's", XLE: 'Energy ETF', XOM: 'Exxon Mobil',
};
