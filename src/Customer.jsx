import { ITEM_BY_ID, money } from "./items.jsx";
import { CHAR_BY_ID, Person } from "./characters.jsx";

export default function Customer({ c, now, mood, asking }) {
  const bubble = c.bubble && now < c.bubble.until ? c.bubble : asking ? { text: `I'll pay ${money(asking)}`, kind: "ask" } : null;
  const BubbleIcon = bubble?.item ? ITEM_BY_ID[bubble.item].Icon : null;
  const look = CHAR_BY_ID[c.charId].look;

  return (
    <div
      className={`customer ${c.shakeUntil > now ? "shake" : ""}`}
      style={{ left: `${c.x}%`, top: `${c.y}%`, zIndex: Math.round(c.y * 10) }}
    >
      {bubble && (
        <div className={`bubble ${bubble.kind || ""}`}>
          {BubbleIcon && <BubbleIcon size={18} />}
          {bubble.text && <span>{bubble.text}</span>}
        </div>
      )}
      <Person look={look} mood={mood} walking={c.moving} />
      {c.basket.length > 0 && (
        <div className="basket">
          {c.basket.slice(0, 4).map((b, i) => {
            const it = ITEM_BY_ID[b.id];
            return <it.Icon key={i} size={13} />;
          })}
        </div>
      )}
    </div>
  );
}
