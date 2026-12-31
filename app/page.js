'use client';
import { useEffect, useState } from 'react';

// naam, price, rang, pankhudiyan, type
const flowers = [
  ['Gulab', 50, '#d6336c', 8, 'Pyaar'], ['Genda', 30, '#f59f00', 16, 'Tyohar'],
  ['Kamal', 90, '#f783ac', 10, 'Pooja'], ['Chameli', 40, '#ffffff', 6, 'Khushboo'],
  ['Surajmukhi', 45, '#fcc419', 14, 'Khushi'], ['Tulip', 80, '#f06595', 5, 'Pyaar'],
  ['Lily', 100, '#ffd8e4', 6, 'Khushi'], ['Orchid', 150, '#9c36b5', 5, 'Khushi'],
  ['Gudhal', 35, '#e03131', 5, 'Pooja'], ['Rajnigandha', 60, '#f8f9fa', 7, 'Khushboo'],
  ['Daisy', 40, '#ffffff', 18, 'Khushi'], ['Lavender', 120, '#845ef7', 12, 'Khushboo'],
  ['Mogra', 35, '#fffdf0', 9, 'Pooja'], ['Carnation', 70, '#ff8787', 20, 'Pyaar'],
  ['Gerbera', 55, '#ff6b35', 15, 'Khushi'], ['Cherry Blossom', 130, '#ffc9d9', 5, 'Pyaar'],
];
const types = ['Sab', 'Pyaar', 'Pooja', 'Khushi', 'Khushboo', 'Tyohar'];

function Bloom({ color, petals }) {
  return (
    <svg viewBox="-50 -50 100 100" className="bloom" aria-hidden="true">
      {[1, 0.65].map((s, ring) => Array.from({ length: petals }, (_, i) => (
        <ellipse key={`${ring}-${i}`} cy={-24 * s} rx={Math.max(6, 75 / petals) * s} ry={23 * s}
          fill={color} stroke="#1f403033"
          transform={`rotate(${(360 / petals) * (i + ring / 2)})`} />
      )))}
      <circle r="9" fill="#e8a200" />
    </svg>
  );
}

export default function Home() {
  const [type, setType] = useState('Sab');
  const [wish, setWish] = useState(null);
  const [left, setLeft] = useState('');
  const [rain, setRain] = useState([]);

  const shower = (color) => setRain(Array.from({ length: 45 }, (_, i) => ({
    id: `${Date.now()}-${i}`, color: i % 3 ? color : '#f5b700',
    x: Math.random() * 100, d: Math.random() * 1.2,
  })));

  useEffect(() => {
    shower('#f06595');
    const tick = () => {
      const ms = new Date(2027, 0, 1) - new Date();
      const p = (n) => String(Math.floor(n)).padStart(2, '0');
      setLeft(ms > 0
        ? `Naya saal ${p(ms / 36e5)}:${p((ms / 6e4) % 60)}:${p((ms / 1000) % 60)} mein`
        : 'Naya saal aa gaya!');
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  const open = (title, text, color) => { setWish({ title, text, color }); shower(color); };

  return (
    <>
      <div className="rain" aria-hidden="true">
        {rain.map((r) => <i key={r.id} style={{ left: `${r.x}%`, background: r.color, animationDelay: `${r.d}s` }} />)}
      </div>

      <nav><b>🌿 Phool Ghar</b><a href="#phool">Phool dekhein</a></nav>

      <header>
        <div>
          <p className="timer">{left}</p>
          <h1>Happy New Year 2027</h1>
          <p>Taaze guldaste, naye saal ki nayi khushboo. Apna pasandida phool chuniye.</p>
          <button className="btn" onClick={() => open('Happy New Year 2027 🎆', 'Aapka saal phoolon jaisa mehke.', '#d6336c')}>Shubhkamna kholein</button>
        </div>
        <Bloom color="#f783ac" petals={12} />
      </header>

      <main id="phool">
        <h2>Hamare phool</h2>
        <div className="filters">
          {types.map((t) => <button key={t} aria-pressed={type === t} onClick={() => setType(t)}>{t}</button>)}
        </div>
        <section>
          {flowers.filter((f) => type === 'Sab' || f[4] === type).map(([name, price, color, petals]) => (
            <article key={name}>
              <button className="pick" aria-label={`${name} se shubhkamna`}
                onClick={() => open('Happy New Year! 🌸', `${name} ki taraf se dher saari khushiyan.`, color)}>
                <Bloom color={color} petals={petals} />
              </button>
              <h3>{name}</h3>
              <p>₹{price} per guldasta</p>
              <button className="btn" onClick={() => open('Welcome Preeti! Happy New Year 2027 🌸', `Aapne ${name} ka guldasta chuna hai.`, color)}>Order karein</button>
            </article>
          ))}
        </section>
      </main>

      <footer>Phool Ghar, pyaar se saje guldaste 💐</footer>

      {wish && (
        <div className="overlay" onClick={() => setWish(null)}>
          <div className="popup" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <Bloom color={wish.color} petals={12} />
            <h2>{wish.title}</h2>
            <p>{wish.text}</p>
            <button className="btn" autoFocus onClick={() => setWish(null)}>Band karein</button>
          </div>
        </div>
      )}
    </>
  );
}
