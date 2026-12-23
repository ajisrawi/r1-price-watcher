# Price Watcher for Rabbit r1

Live stock and crypto prices with up or down arrows and charts, sized for the r1 screen (240x282).
Plain HTML, CSS and JavaScript: no build step, API key or account.

Stocks come from [Kraken](https://www.kraken.com)'s public price API (refreshed every 30 seconds) and coins from [CoinGecko](https://www.coingecko.com) (every 60 seconds).

## Controls

| Input | In the list | On a price |
| --- | --- | --- |
| Scroll wheel | Move selection | Next or previous item |
| Side button | Open | Change chart range |
| Hold side button | Back | Back to the list |
| Touch | Tap a row, + to add | Tap a range, tap the star to stop watching |

On a computer: arrow keys = wheel, Enter = side button, Escape = back.

## Try it on a computer

Run `python -m http.server 8125` in this folder, then open http://localhost:8125.

## Install on the r1

1. Open https://ajisrawi.github.io/r1-price-watcher/install.html on a computer.
2. Scan the QR code with the r1 camera and confirm.

## Limits

- Up or down compares with 24 hours ago, for both stocks and coins.
- Stock prices are for Kraken's tokenized shares. They trade around the clock and track the real share price closely, but not exactly.
- About 180 US stocks and funds are covered. There are no indexes, but SPY follows the S&P 500.
- CoinGecko's free limit is low. When it is reached, the last prices stay on screen and the list says "Crypto delayed".
