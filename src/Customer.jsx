import { ITEM_BY_ID } from "./items.js";

// A little blob shopper. mood: "happy" | "meh" | "mad"
export function Shopper({ body, mood }) {
  const mouth =
    mood === "happy" ? "M 15 25 Q 20 29 25 25" :
    mood === "meh" ? "M 15 26 L 25 26" :
    "M 15 28 Q 20 24 25 28";
  return (
    <svg viewBox="0 0 40 52" className="shopper" aria-hidden="true">
      <rect x="6" y="28" width="28" height="24" rx="12" fill={body} />
      <circle cx="20" cy="20" r="13" fill="#ffe0bd" />
      <path d="M 7 17 Q 20 2 33 17 Q 27 10 20 11 Q 13 10 7 17 Z" fill={body} opacity=".85" />
      <circle cx="15" cy="20" r="1.8" fill="#2b1a4a" />
      <circle cx="25" cy="20" r="1.8" fill="#2b1a4a" />
      {mood === "mad" && (
        <>
          <path d="M 12 16 L 17 17.5" stroke="#2b1a4a" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M 28 16 L 23 17.5" stroke="#2b1a4a" strokeWidth="1.4" strokeLinecap="round" />
        </>
      )}
      <path d={mouth} stroke="#2b1a4a" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export default function Customer({ c, now, onTap }) {
  const item = ITEM_BY_ID[c.want];
  const left = Math.max(0, 1 - (now - c.arrivedAt) / c.patience);
  const mood = c.leaving ? (c.result === "bought" ? "happy" : "mad") : left > 0.5 ? "happy" : left > 0.25 ? "meh" : "mad";
  const Icon = item.Icon;

  return (
    <button
      className={`customer ${c.leaving ? "leaving" : ""} ${c.shake ? "shake" : ""}`}
      onClick={() => onTap(c.id)}
      aria-label={`Customer wants ${item.name}`}
      disabled={c.leaving}
    >
      <div className="bubble">
        {c.leaving ? (
          <span className="bubble-text">{c.result === "bought" ? "Thanks!" : c.result === "pricey" ? "Too pricey!" : "Hmph!"}</span>
        ) : (
          <Icon size={26} color={item.color} strokeWidth={2.4} aria-hidden="true" />
        )}
      </div>
      <Shopper body={c.body} mood={mood} />
      {!c.leaving && (
        <div className="patience">
          <div className="patience-fill" style={{ width: `${left * 100}%`, background: left > 0.5 ? "#4ade80" : left > 0.25 ? "#ffc83d" : "#ff5a5f" }} />
        </div>
      )}
    </button>
  );
}
