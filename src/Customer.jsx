import { ITEM_BY_ID, money } from "./items.js";

const SKINS = ["#ffe0bd", "#f1c27d", "#e0ac69", "#c68642", "#8d5524", "#ffd7c2"];
const HAIRS = ["#2b1a12", "#5a3825", "#a0522d", "#e8c46a", "#1c1c1c", "#c0392b", "#8e8e8e", "#6b4bd6"];
const SHIRTS = ["#6b4bd6", "#ff5a5f", "#2bb3a3", "#ff8a3d", "#3d7bff", "#e04fa0", "#5cb85c", "#f5c542", "#22313f"];
const PANTS = ["#2c3e70", "#3b3b3b", "#6b4f3a", "#1f5f8b", "#4a4a6a"];
const STYLES = ["short", "long", "spiky", "bun", "cap", "curly"];
const pick = (a) => a[Math.floor(Math.random() * a.length)];

export function randomLook() {
  return { skin: pick(SKINS), hair: pick(HAIRS), shirt: pick(SHIRTS), pants: pick(PANTS), style: pick(STYLES), hat: pick(SHIRTS) };
}

function Hair({ style, hair, hat }) {
  switch (style) {
    case "long":
      return (
        <>
          <path d="M 9 20 Q 8 6 20 6 Q 32 6 31 20 L 32 33 Q 28 30 28 22 Q 26 13 20 13 Q 14 13 12 22 Q 12 30 8 33 Z" fill={hair} />
        </>
      );
    case "spiky":
      return <path d="M 10 17 L 11 9 L 14 12 L 16 5 L 19 10 L 22 4 L 24 10 L 27 6 L 28 12 L 31 10 L 30 18 Q 25 12 20 12 Q 15 12 10 17 Z" fill={hair} />;
    case "bun":
      return (
        <>
          <circle cx="20" cy="5" r="4.5" fill={hair} />
          <path d="M 10 18 Q 9 7 20 7 Q 31 7 30 18 Q 26 12 20 12 Q 14 12 10 18 Z" fill={hair} />
        </>
      );
    case "cap":
      return (
        <>
          <path d="M 10 15 Q 10 6 20 6 Q 30 6 30 15 Z" fill={hat} />
          <rect x="18" y="13" width="17" height="3" rx="1.5" fill={hat} />
          <circle cx="20" cy="6.5" r="1.3" fill="#fff8" />
        </>
      );
    case "curly":
      return (
        <g fill={hair}>
          {[[11, 14], [14, 9], [19, 7], [24, 8], [28, 12], [30, 17], [10, 19]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="4" />
          ))}
        </g>
      );
    default:
      return <path d="M 10 17 Q 9 6 20 6 Q 31 6 30 17 Q 27 11 20 11.5 Q 13 11 10 17 Z" fill={hair} />;
  }
}

// mood: happy | meh | mad
export function Person({ look, mood = "happy", walking = false }) {
  const mouth =
    mood === "happy" ? "M 16.5 23 Q 20 26.5 23.5 23" :
    mood === "meh" ? "M 17 24 L 23 24" :
    "M 16.5 25.5 Q 20 22 23.5 25.5";
  return (
    <svg viewBox="0 0 40 72" className={`person ${walking ? "walking" : ""}`} aria-hidden="true">
      <ellipse cx="20" cy="70" rx="11" ry="2.2" fill="#0002" />
      {/* legs */}
      <g className="leg leg-l">
        <rect x="13" y="46" width="6" height="20" rx="2.5" fill={look.pants} />
        <rect x="11.5" y="64" width="8" height="4" rx="2" fill="#2b2b2b" />
      </g>
      <g className="leg leg-r">
        <rect x="21" y="46" width="6" height="20" rx="2.5" fill={look.pants} />
        <rect x="20.5" y="64" width="8" height="4" rx="2" fill="#2b2b2b" />
      </g>
      {/* arms */}
      <g className="arm arm-l">
        <rect x="5" y="31" width="6" height="16" rx="3" fill={look.shirt} />
        <circle cx="8" cy="48" r="3" fill={look.skin} />
      </g>
      <g className="arm arm-r">
        <rect x="29" y="31" width="6" height="16" rx="3" fill={look.shirt} />
        <circle cx="32" cy="48" r="3" fill={look.skin} />
      </g>
      {/* body */}
      <rect x="10" y="29" width="20" height="21" rx="6" fill={look.shirt} />
      <path d="M 16 29 Q 20 33 24 29" fill="none" stroke="#0002" strokeWidth="1.5" />
      {/* neck + head */}
      <rect x="17.5" y="25" width="5" height="5" fill={look.skin} />
      <circle cx="20" cy="17" r="10" fill={look.skin} />
      <Hair style={look.style} hair={look.hair} hat={look.hat} />
      {/* face */}
      <circle cx="16" cy="18" r="1.5" fill="#2b1a4a" />
      <circle cx="24" cy="18" r="1.5" fill="#2b1a4a" />
      <circle cx="16.5" cy="17.5" r=".5" fill="#fff" />
      <circle cx="24.5" cy="17.5" r=".5" fill="#fff" />
      {mood === "mad" && (
        <>
          <path d="M 13.5 14.5 L 18 15.8" stroke="#2b1a4a" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M 26.5 14.5 L 22 15.8" stroke="#2b1a4a" strokeWidth="1.2" strokeLinecap="round" />
        </>
      )}
      {mood === "happy" && (
        <>
          <circle cx="13.5" cy="21.5" r="1.6" fill="#ff8a8a" opacity=".5" />
          <circle cx="26.5" cy="21.5" r="1.6" fill="#ff8a8a" opacity=".5" />
        </>
      )}
      <path d={mouth} stroke="#2b1a4a" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export default function Customer({ c, now, mood, asking }) {
  const walking = c.moving;
  const bubble = c.bubble && now < c.bubble.until ? c.bubble : asking ? { text: `I'll pay ${money(asking)}`, kind: "ask" } : null;
  const BubbleIcon = bubble?.item ? ITEM_BY_ID[bubble.item].Icon : null;

  return (
    <div
      className={`customer ${c.shakeUntil > now ? "shake" : ""}`}
      style={{ left: `${c.x}%`, top: `${c.y}%`, zIndex: Math.round(c.y * 10) }}
    >
      {bubble && (
        <div className={`bubble ${bubble.kind || ""}`}>
          {BubbleIcon && <BubbleIcon size={18} color={ITEM_BY_ID[bubble.item].color} strokeWidth={2.6} />}
          {bubble.text && <span>{bubble.text}</span>}
        </div>
      )}
      <Person look={c.look} mood={mood} walking={walking} />
      {c.basket.length > 0 && (
        <div className="basket">
          {c.basket.slice(0, 4).map((b, i) => {
            const it = ITEM_BY_ID[b.id];
            return <it.Icon key={i} size={11} color={it.color} strokeWidth={3} />;
          })}
        </div>
      )}
    </div>
  );
}
