import { Apple, Milk, Croissant, Candy, Coffee, Cookie, Pizza, IceCreamCone } from "lucide-react";

// All money is in cents.
// cost = what one unit costs you from the supplier
// min/max = the range customers will pay (they pick a random price in it, in 25c steps)
// unlock = one-time cost to add it to your phone's catalog
export const ITEMS = [
  { id: "apple", name: "Apple", Icon: Apple, color: "#ff5a5f", cost: 100, min: 150, max: 250, unlock: 0 },
  { id: "milk", name: "Milk", Icon: Milk, color: "#5bc0f0", cost: 200, min: 300, max: 450, unlock: 0 },
  { id: "croissant", name: "Croissant", Icon: Croissant, color: "#ffb21a", cost: 250, min: 350, max: 500, unlock: 0 },
  { id: "candy", name: "Candy", Icon: Candy, color: "#ff7ad9", cost: 75, min: 125, max: 225, unlock: 5000 },
  { id: "coffee", name: "Coffee", Icon: Coffee, color: "#b07a4f", cost: 300, min: 450, max: 650, unlock: 15000 },
  { id: "cookie", name: "Cookie", Icon: Cookie, color: "#d08a45", cost: 150, min: 225, max: 350, unlock: 30000 },
  { id: "pizza", name: "Pizza", Icon: Pizza, color: "#ff8a3d", cost: 500, min: 700, max: 1000, unlock: 60000 },
  { id: "icecream", name: "Ice Cream", Icon: IceCreamCone, color: "#f28ab8", cost: 400, min: 550, max: 800, unlock: 100000 }
];

export const ITEM_BY_ID = Object.fromEntries(ITEMS.map((i) => [i.id, i]));

export const BOX_SIZE = 5;
export const SHELF_CAPACITY = 6;
export const SHELF_COUNT = 6;

export const money = (cents) => `$${(cents / 100).toFixed(2)}`;

export function randomPrice(item) {
  const steps = Math.round((item.max - item.min) / 25);
  return item.min + 25 * Math.floor(Math.random() * (steps + 1));
}

// how likely a customer accepts your price, based on how far above their ask it is
export function acceptChance(typed, ask) {
  const r = typed / ask;
  if (r <= 1) return 1;
  return Math.max(0, 1 - (r - 1) * 2); // 125% = 50%, 150%+ = never
}
