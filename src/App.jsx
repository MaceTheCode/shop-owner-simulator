import { useState } from "react";
import { Play, Coins, Store } from "lucide-react";

const VERSION = "v0.1";

function Shop() {
  const stripes = [];
  for (let i = 0; i < 6; i++) {
    const x = 18 + (i * 64) / 6, w = 64 / 6;
    const fill = i % 2 === 0 ? "#ff5a5f" : "#ffffff";
    stripes.push(
      <g key={i} fill={fill}>
        <rect x={x} y={34} width={w} height={12 - w / 2} />
        <path d={`M ${x} ${46 - w / 2} A ${w / 2} ${w / 2} 0 0 0 ${x + w} ${46 - w / 2} Z`} />
      </g>
    );
  }
  return (
    <svg className="shop" viewBox="10 14 80 74" aria-hidden="true">
      <rect x="22" y="40" width="56" height="40" rx="2" fill="#fff4e0" />
      <rect x="30" y="20" width="40" height="12" rx="2.5" fill="#ffc83d" />
      <text x="50" y="28.6" textAnchor="middle" className="sign-text">OPEN</text>
      {stripes}
      <rect x="27" y="56" width="12" height="12" rx="1.2" fill="#7fd6ff" />
      <rect x="61" y="56" width="12" height="12" rx="1.2" fill="#7fd6ff" />
      <rect x="27" y="61.4" width="12" height="1.2" fill="#fff4e0" opacity=".7" />
      <rect x="61" y="61.4" width="12" height="1.2" fill="#fff4e0" opacity=".7" />
      <rect x="43" y="56" width="14" height="24" rx="1.5" fill="#6b4bd6" />
      <circle cx="54.5" cy="68" r="1" fill="#ffc83d" />
      <rect x="16" y="79" width="68" height="4" rx="1" fill="#ffc83d" />
    </svg>
  );
}

export default function App() {
  const [toast, setToast] = useState(false);

  const play = () => {
    setToast(true);
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => setToast(false), 2200);
  };

  return (
    <main className="screen">
      <div className="stars" aria-hidden="true">
        {Array.from({ length: 24 }, (_, i) => (
          <span key={i} style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 60}%`, animationDelay: `${(i % 7) * 0.4}s` }} />
        ))}
      </div>

      <div className="coins" aria-hidden="true">
        {[12, 30, 70, 88].map((left, i) => (
          <Coins key={i} className="coin" style={{ left: `${left}%`, animationDelay: `${i * 1.3}s` }} />
        ))}
      </div>

      <header className="title">
        <h1>
          <span className="t1">Shop Owner</span>
          <span className="t2">Simulator</span>
        </h1>
        <p className="tagline">From tiny stand to mega store</p>
      </header>

      <div className="stage">
        <Shop />
      </div>

      <button className="play" onClick={play}>
        <Play className="play-icon" aria-hidden="true" fill="currentColor" />
        PLAY
      </button>

      <footer className="foot">
        <Store size={14} aria-hidden="true" /> {VERSION}
      </footer>

      <div className={`toast ${toast ? "show" : ""}`} role="status">Coming soon!</div>
    </main>
  );
}
