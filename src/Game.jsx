import { useEffect, useReducer, useState } from "react";
import { ArrowLeft, Coins, Lock, Minus, Plus, PackagePlus, Users, UserX } from "lucide-react";
import { ITEMS, ITEM_BY_ID, RESTOCK_AMOUNT } from "./items.js";
import Customer from "./Customer.jsx";

const SAVE_KEY = "sos-save-v1";
const MAX_QUEUE = 4;
const BODY_COLORS = ["#6b4bd6", "#ff5a5f", "#2bb3a3", "#ff8a3d", "#3d7bff", "#e04fa0", "#5cb85c", "#8a5cf6"];

function freshState() {
  const items = {};
  for (const it of ITEMS) items[it.id] = { unlocked: it.unlock === 0, stock: 0, price: it.price };
  items.apple.stock = 5;
  items.milk.stock = 3;
  items.croissant.stock = 2;
  return { money: 30, items, served: 0, lost: 0 };
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(SAVE_KEY));
    if (saved && saved.items) {
      const base = freshState();
      return { ...base, ...saved, items: { ...base.items, ...saved.items } };
    }
  } catch {}
  return freshState();
}

function init() {
  return { ...loadState(), customers: [], floaters: [], nextSpawn: Date.now() + 1500, toast: null };
}

let uid = 0;
const rand = (a, b) => a + Math.random() * (b - a);

function reducer(s, a) {
  switch (a.type) {
    case "tick": {
      const now = a.now;
      let customers = s.customers;
      let lost = s.lost;

      // impatient customers walk out
      customers = customers.map((c) => {
        if (!c.leaving && now - c.arrivedAt > c.patience) {
          lost++;
          return { ...c, leaving: true, result: "angry", leftAt: now };
        }
        if (c.shake && now - c.shake > 400) return { ...c, shake: 0 };
        return c;
      });
      customers = customers.filter((c) => !c.leaving || now - c.leftAt < 900);

      // new customers walk in
      let nextSpawn = s.nextSpawn;
      if (now >= nextSpawn) {
        const waiting = customers.filter((c) => !c.leaving).length;
        if (waiting < MAX_QUEUE) {
          const unlocked = ITEMS.filter((it) => s.items[it.id].unlocked);
          const want = unlocked[Math.floor(Math.random() * unlocked.length)].id;
          customers = [...customers, {
            id: ++uid,
            want,
            body: BODY_COLORS[Math.floor(Math.random() * BODY_COLORS.length)],
            arrivedAt: now,
            patience: rand(9000, 14000)
          }];
        }
        nextSpawn = now + rand(2500, 5500);
      }

      const floaters = s.floaters.filter((f) => now - f.at < 1000);
      const toast = s.toast && now - s.toast.at < 1800 ? s.toast : null;
      return { ...s, customers, lost, nextSpawn, floaters, toast };
    }

    case "serve": {
      const c = s.customers.find((x) => x.id === a.id);
      if (!c || c.leaving) return s;
      const item = ITEM_BY_ID[c.want];
      const inv = s.items[c.want];
      const now = a.now;

      if (inv.stock <= 0) {
        return {
          ...s,
          customers: s.customers.map((x) => (x.id === c.id ? { ...x, shake: now } : x)),
          toast: { text: `Out of ${item.name}! Restock below.`, at: now }
        };
      }

      // pricier than normal = less likely to buy
      const ratio = inv.price / item.price;
      const chance = Math.max(0, Math.min(1, 1 - (ratio - 1) * 0.8));
      const slot = s.customers.findIndex((x) => x.id === c.id);

      if (Math.random() > chance) {
        return {
          ...s,
          lost: s.lost + 1,
          customers: s.customers.map((x) => (x.id === c.id ? { ...x, leaving: true, result: "pricey", leftAt: now } : x))
        };
      }

      return {
        ...s,
        money: s.money + inv.price,
        served: s.served + 1,
        items: { ...s.items, [c.want]: { ...inv, stock: inv.stock - 1 } },
        customers: s.customers.map((x) => (x.id === c.id ? { ...x, leaving: true, result: "bought", leftAt: now } : x)),
        floaters: [...s.floaters, { id: ++uid, text: `+$${inv.price}`, slot, at: now }]
      };
    }

    case "restock": {
      const item = ITEM_BY_ID[a.id];
      const total = item.cost * RESTOCK_AMOUNT;
      if (s.money < total) return { ...s, toast: { text: "Not enough money!", at: Date.now() } };
      const inv = s.items[a.id];
      return { ...s, money: s.money - total, items: { ...s.items, [a.id]: { ...inv, stock: inv.stock + RESTOCK_AMOUNT } } };
    }

    case "price": {
      const item = ITEM_BY_ID[a.id];
      const inv = s.items[a.id];
      const price = Math.max(1, Math.min(item.price * 3, inv.price + a.delta));
      return { ...s, items: { ...s.items, [a.id]: { ...inv, price } } };
    }

    case "unlock": {
      const item = ITEM_BY_ID[a.id];
      if (s.money < item.unlock) return { ...s, toast: { text: "Not enough money!", at: Date.now() } };
      return {
        ...s,
        money: s.money - item.unlock,
        items: { ...s.items, [a.id]: { ...s.items[a.id], unlocked: true } },
        toast: { text: `Now selling ${item.name}!`, at: Date.now() }
      };
    }

    default:
      return s;
  }
}

export default function Game({ onExit }) {
  const [s, dispatch] = useReducer(reducer, null, init);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const t = setInterval(() => {
      const n = Date.now();
      setNow(n);
      dispatch({ type: "tick", now: n });
    }, 100);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({ money: s.money, items: s.items, served: s.served, lost: s.lost }));
    } catch {}
  }, [s.money, s.items, s.served, s.lost]);


  return (
    <main className="game">
      <header className="topbar">
        <button className="icon-btn" onClick={onExit} aria-label="Back to title">
          <ArrowLeft size={22} />
        </button>
        <div className="money">
          <Coins size={22} aria-hidden="true" />
          <span>${s.money}</span>
        </div>
        <div className="stats">
          <span><Users size={14} aria-hidden="true" /> {s.served}</span>
          <span><UserX size={14} aria-hidden="true" /> {s.lost}</span>
        </div>
      </header>

      <section className="scene">
        <div className="shelves" aria-hidden="true">
          {[0, 1].map((row) => (
            <div className="shelf" key={row}>
              {ITEMS.filter((it) => s.items[it.id].unlocked).slice(row * 4, row * 4 + 4).map((it) => (
                <div className="shelf-item" key={it.id}>
                  <it.Icon size={22} color={it.color} strokeWidth={2.4} />
                  <span>{s.items[it.id].stock}</span>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="queue">
          {s.customers.length === 0 && <p className="empty">Waiting for customers...</p>}
          {s.customers.map((c) => (
            <Customer key={c.id} c={c} now={now} onTap={(id) => dispatch({ type: "serve", id, now: Date.now() })} />
          ))}
        </div>
        <div className="counter" aria-hidden="true" />

        {s.floaters.map((f) => (
          <div key={f.id} className="floater" style={{ left: `${(f.slot + 0.5) * (100 / Math.max(4, s.customers.length))}%` }}>{f.text}</div>
        ))}
        {s.toast && <div className="game-toast" role="status">{s.toast.text}</div>}
      </section>

      <section className="panel">
        <h2>Tap a customer to sell</h2>
        <ul className="item-list">
          {ITEMS.map((it) => {
            const inv = s.items[it.id];
            if (!inv.unlocked) {
              return (
                <li key={it.id} className="item-row locked">
                  <div className="item-icon"><Lock size={20} /></div>
                  <div className="item-info">
                    <strong>{it.name}</strong>
                    <small>Sells for about ${it.price}</small>
                  </div>
                  <button className="buy-btn" disabled={s.money < it.unlock} onClick={() => dispatch({ type: "unlock", id: it.id })}>
                    Unlock ${it.unlock}
                  </button>
                </li>
              );
            }
            const restockCost = it.cost * RESTOCK_AMOUNT;
            return (
              <li key={it.id} className="item-row">
                <div className="item-icon" style={{ color: it.color }}><it.Icon size={24} strokeWidth={2.4} /></div>
                <div className="item-info">
                  <strong>{it.name}</strong>
                  <small className={inv.stock === 0 ? "out" : ""}>{inv.stock === 0 ? "Out of stock" : `${inv.stock} in stock`}</small>
                </div>
                <div className="price-ctl">
                  <button aria-label={`Lower ${it.name} price`} onClick={() => dispatch({ type: "price", id: it.id, delta: -1 })}><Minus size={14} /></button>
                  <span className={inv.price > it.price ? "high" : ""}>${inv.price}</span>
                  <button aria-label={`Raise ${it.name} price`} onClick={() => dispatch({ type: "price", id: it.id, delta: 1 })}><Plus size={14} /></button>
                </div>
                <button className="buy-btn" disabled={s.money < restockCost} onClick={() => dispatch({ type: "restock", id: it.id })}>
                  <PackagePlus size={16} aria-hidden="true" /> +{RESTOCK_AMOUNT} ${restockCost}
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
