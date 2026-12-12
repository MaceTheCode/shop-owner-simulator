import { Apple, Milk, Croissant, Candy, Coffee, Cookie, Pizza, IceCreamCone } from "lucide-react";

// cost = what you pay the supplier per unit, price = default sell price, unlock = cost to start selling it
export const ITEMS = [
  { id: "apple", name: "Apple", Icon: Apple, color: "#ff5a5f", cost: 1, price: 2, unlock: 0 },
  { id: "milk", name: "Milk", Icon: Milk, color: "#7fd6ff", cost: 2, price: 4, unlock: 0 },
  { id: "croissant", name: "Croissant", Icon: Croissant, color: "#ffb21a", cost: 3, price: 5, unlock: 0 },
  { id: "candy", name: "Candy", Icon: Candy, color: "#ff7ad9", cost: 1, price: 3, unlock: 50 },
  { id: "coffee", name: "Coffee", Icon: Coffee, color: "#b07a4f", cost: 4, price: 7, unlock: 150 },
  { id: "cookie", name: "Cookie", Icon: Cookie, color: "#e0a060", cost: 2, price: 4, unlock: 300 },
  { id: "pizza", name: "Pizza", Icon: Pizza, color: "#ff8a3d", cost: 6, price: 11, unlock: 600 },
  { id: "icecream", name: "Ice Cream", Icon: IceCreamCone, color: "#ffd1e8", cost: 5, price: 9, unlock: 1000 }
];

export const ITEM_BY_ID = Object.fromEntries(ITEMS.map((i) => [i.id, i]));

export const RESTOCK_AMOUNT = 5;
