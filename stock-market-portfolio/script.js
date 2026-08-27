const stocks = [
  { symbol: 'GOOGL', name: 'Alphabet', price: 201.42 },
  { symbol: 'META', name: 'Meta', price: 611.18 },
  { symbol: 'TSLA', name: 'Tesla', price: 372.65 },
  { symbol: 'AVGO', name: 'Broadcom', price: 318.24 }
];

const grid = document.getElementById('watchlistGrid');
const button = document.getElementById('shuffleButton');

document.getElementById('year').textContent = new Date().getFullYear();

function randomMove() {
  return Number(((Math.random() * 5.4) - 2.2).toFixed(2));
}

function renderWatchlist() {
  grid.innerHTML = stocks.map(stock => {
    const move = randomMove();
    const direction = move >= 0 ? 'positive' : 'negative';
    const sign = move >= 0 ? '+' : '';
    return `
      <article class="watch-card">
        <div class="row">
          <div><strong>${stock.symbol}</strong><br><small>${stock.name}</small></div>
          <span class="${direction}">${sign}${move}%</span>
        </div>
        <div class="price">$${stock.price.toFixed(2)}</div>
      </article>`;
  }).join('');
}

button.addEventListener('click', renderWatchlist);
renderWatchlist();
