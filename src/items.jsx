// Hand-drawn item art. Each Icon takes `size` (other props are ignored so old call sites still work).
const Art = ({ size = 24, children }) => (
  <svg width={size * 1.35} height={size * 1.35} viewBox="0 0 24 24" aria-hidden="true" style={{ flex: "none" }}>{children}</svg>
);

const AppleArt = ({ size }) => (
  <Art size={size}>
    <path d="M12 7.5 C 9 5.5 4 6.5 4 12 C 4 17 7.5 21 10 21 C 11 21 11.3 20.4 12 20.4 C 12.7 20.4 13 21 14 21 C 16.5 21 20 17 20 12 C 20 6.5 15 5.5 12 7.5 Z" fill="#e8343b" />
    <path d="M12 7.5 C 15 5.5 20 6.5 20 12 C 20 17 16.5 21 14 21 C 15.5 19 17 16 17 12 C 17 9 15 7.5 12 7.5 Z" fill="#b8212a" />
    <ellipse cx="8" cy="11" rx="1.4" ry="2.4" fill="#fff" opacity=".55" transform="rotate(-20 8 11)" />
    <path d="M12 7.5 Q 12 5 13.5 3" stroke="#6b3e1f" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <path d="M13 5 Q 16 2.5 18.5 4 Q 16 6.5 13 5 Z" fill="#4caf50" />
  </Art>
);

const MilkArt = ({ size }) => (
  <Art size={size}>
    <path d="M7 8 L 12 4 L 17 8 Z" fill="#3d7bff" />
    <rect x="10.5" y="2.5" width="3" height="2" rx=".5" fill="#2a5cd6" />
    <rect x="7" y="8" width="10" height="13.5" rx="1" fill="#ffffff" stroke="#d6dbe8" strokeWidth=".8" />
    <rect x="7" y="8" width="10" height="2" fill="#e8ecf6" />
    <rect x="8.5" y="12" width="7" height="5.5" rx="1" fill="#3d7bff" />
    <path d="M10 15.5 Q 12 13 14 15.5" stroke="#fff" strokeWidth="1" fill="none" strokeLinecap="round" />
  </Art>
);

const CroissantArt = ({ size }) => (
  <Art size={size}>
    <path d="M3 15 Q 4 10 7 9 L 9 15 Q 6 17 3 15 Z" fill="#e39a2d" />
    <path d="M21 15 Q 20 10 17 9 L 15 15 Q 18 17 21 15 Z" fill="#e39a2d" />
    <path d="M7 9 Q 8.5 6.5 10 6.5 L 10.5 15.5 Q 8.5 16 9 15 Z" fill="#f2b84b" />
    <path d="M17 9 Q 15.5 6.5 14 6.5 L 13.5 15.5 Q 15.5 16 15 15 Z" fill="#f2b84b" />
    <path d="M10 6.5 Q 12 5.5 14 6.5 L 13.5 16 Q 12 16.8 10.5 16 Z" fill="#f7c95e" />
    <path d="M10.8 8 Q 12 7.4 13.2 8" stroke="#fff3" strokeWidth=".8" fill="none" />
    <path d="M8 10 L 9.5 14 M 16 10 L 14.5 14" stroke="#c47f1a" strokeWidth=".6" />
  </Art>
);

const CandyArt = ({ size }) => (
  <Art size={size}>
    <path d="M7 12 L 2.5 8 L 3 12 L 2.5 16 Z" fill="#ff8fd0" />
    <path d="M17 12 L 21.5 8 L 21 12 L 21.5 16 Z" fill="#ff8fd0" />
    <circle cx="12" cy="12" r="5.5" fill="#ff4fae" />
    <path d="M8 9 Q 12 12 9 16 M 12 6.5 Q 15 11 11 17.5 M 15.5 8 Q 17 12 14.5 16.5" stroke="#fff" strokeWidth="1.3" fill="none" />
    <ellipse cx="10" cy="9.5" rx="1.2" ry=".8" fill="#fff" opacity=".6" />
  </Art>
);

const CoffeeArt = ({ size }) => (
  <Art size={size}>
    <path d="M6.5 7 L 17.5 7 L 16 21 L 8 21 Z" fill="#ffffff" stroke="#d6dbe8" strokeWidth=".6" />
    <path d="M7.2 11 L 16.8 11 L 16.2 16.5 L 7.8 16.5 Z" fill="#8b5a3c" />
    <rect x="5.5" y="5" width="13" height="2.6" rx="1.2" fill="#5a3a26" />
    <rect x="7.5" y="3.4" width="9" height="2" rx="1" fill="#6e4730" />
    <circle cx="12" cy="13.7" r="1.4" fill="#f5e6d3" />
  </Art>
);

const CookieArt = ({ size }) => (
  <Art size={size}>
    <circle cx="12" cy="12" r="9" fill="#d89a52" />
    <circle cx="12" cy="12" r="9" fill="none" stroke="#b97b3a" strokeWidth="1.2" />
    {[[8, 8.5], [14.5, 7.5], [16, 13], [10, 15.5], [7, 12.5], [12.5, 11.5], [14, 17]].map(([x, y], i) => (
      <ellipse key={i} cx={x} cy={y} rx="1.4" ry="1.1" fill="#4a2a17" />
    ))}
  </Art>
);

const PizzaArt = ({ size }) => (
  <Art size={size}>
    <path d="M3 5 Q 12 1.5 21 5 L 12 22 Z" fill="#f5c542" />
    <path d="M3 5 Q 12 1.5 21 5 L 20 7.2 Q 12 4 4 7.2 Z" fill="#d48a3a" />
    <circle cx="10" cy="9.5" r="1.8" fill="#d63a2f" />
    <circle cx="14.5" cy="10" r="1.6" fill="#d63a2f" />
    <circle cx="12" cy="14.5" r="1.5" fill="#d63a2f" />
    <path d="M7.5 7.5 Q 8 10 9 9" stroke="#fff4" strokeWidth=".6" fill="none" />
  </Art>
);

const IceCreamArt = ({ size }) => (
  <Art size={size}>
    <path d="M7 11 L 17 11 L 12 22.5 Z" fill="#e0a45a" />
    <path d="M8.5 12.5 L 14 18 M 11 12 L 15.5 15 M 15.5 12.5 L 10 18 M 13 12 L 8.5 15" stroke="#b97b3a" strokeWidth=".7" />
    <circle cx="12" cy="8" r="5.5" fill="#ffb3d1" />
    <path d="M6.5 9.5 Q 8 12.5 9 10.5 Q 10 13 11.5 11 Q 13 13.5 14 11 Q 15.5 12.5 17.5 9.5 Z" fill="#ffb3d1" />
    <circle cx="10" cy="6.3" r="1.2" fill="#fff" opacity=".6" />
    <circle cx="13" cy="3.5" r="1.4" fill="#e8343b" />
  </Art>
);

// All money is in cents.
// cost = what one unit costs you from the supplier
// min/max = the range customers will pay (they pick a random price in it, in 25c steps)
// unlock = one-time cost to add it to your phone's catalog
export const ITEMS = [
  { id: "apple", name: "Apple", Icon: AppleArt, color: "#e8343b", cost: 100, min: 150, max: 250, unlock: 0 },
  { id: "milk", name: "Milk", Icon: MilkArt, color: "#3d7bff", cost: 200, min: 300, max: 450, unlock: 0 },
  { id: "croissant", name: "Croissant", Icon: CroissantArt, color: "#f2b84b", cost: 250, min: 350, max: 500, unlock: 0 },
  { id: "candy", name: "Candy", Icon: CandyArt, color: "#ff4fae", cost: 75, min: 125, max: 225, unlock: 5000 },
  { id: "coffee", name: "Coffee", Icon: CoffeeArt, color: "#8b5a3c", cost: 300, min: 450, max: 650, unlock: 15000 },
  { id: "cookie", name: "Cookie", Icon: CookieArt, color: "#d89a52", cost: 150, min: 225, max: 350, unlock: 30000 },
  { id: "pizza", name: "Pizza", Icon: PizzaArt, color: "#f5c542", cost: 500, min: 700, max: 1000, unlock: 60000 },
  { id: "icecream", name: "Ice Cream", Icon: IceCreamArt, color: "#ffb3d1", cost: 400, min: 550, max: 800, unlock: 100000 }
];

export const ITEM_BY_ID = Object.fromEntries(ITEMS.map((i) => [i.id, i]));

export const BOX_SIZE = 5;
export const SHELF_CAPACITY = 6;
export const SHELF_COUNT = 6;

export const money = (cents) => `$${(cents / 100).toFixed(2)}`;

// bias < 0 = cheapskate (leans low), bias > 0 = big spender (leans high)
export function randomPrice(item, bias = 0) {
  let r = Math.random();
  if (bias < 0) r = r * r;
  if (bias > 0) r = 1 - (1 - r) * (1 - r);
  const steps = Math.round((item.max - item.min) / 25);
  return item.min + 25 * Math.min(steps, Math.floor(r * (steps + 1)));
}

// how likely a customer accepts your price, based on how far above their ask it is
export function acceptChance(typed, ask) {
  const r = typed / ask;
  if (r <= 1) return 1;
  return Math.max(0, 1 - (r - 1) * 2); // 125% = 50%, 150%+ = never
}
