import { useEffect, useReducer, useRef, useState } from "react";
import { ArrowLeft, Coins, Smartphone, Plus, Star, Package, Warehouse, BookOpen } from "lucide-react";
import { ITEMS, ITEM_BY_ID, SHELF_CAPACITY, SHELF_COUNT, money, randomPrice, acceptChance } from "./items.jsx";
import Customer from "./Customer.jsx";
import { CHARACTERS, CHAR_BY_ID, pickCharacter } from "./characters.jsx";
import { PhoneModal, ShelfModal, RegisterModal, IndexModal } from "./Modals.jsx";

const SAVE_KEY = "bm-save-v1";
const MAX_IN_STORE = 5;
const SPEED = 22; // % of scene per second
const PATIENCE = 45000; // ms a customer will wait in line
const DOOR = { x: 112, y: 62 }; // just off the right edge of the screen
const SLOT_X = [18, 50, 82];
const slotSpot = (i) => ({ x: SLOT_X[i % 3] + (Math.random() * 8 - 4), y: 50 + Math.random() * 4 });
const queueSpot = (k) => ({ x: 16 + Math.min(k, 4) * 15, y: 73 });

function freshSave() {
  const unlocked = {};
  const backroom = {};
  for (const it of ITEMS) {
    unlocked[it.id] = it.unlock === 0;
    backroom[it.id] = 0;
  }
  backroom.apple = 10;
  backroom.milk = 5;
  backroom.croissant = 5;
  return {
    money: 4000,
    unlocked,
    backroom,
    shelves: Array.from({ length: SHELF_COUNT }, () => ({ item: null, count: 0 })),
    served: 0,
    lost: 0,
    rep: 3,
    met: []
  };
}

function loadSave() {
  try {
    const s = JSON.parse(localStorage.getItem(SAVE_KEY));
    if (s && s.shelves) {
      const base = freshSave();
      return { ...base, ...s, unlocked: { ...base.unlocked, ...s.unlocked }, backroom: { ...base.backroom, ...s.backroom } };
    }
  } catch {}
  return freshSave();
}

let uid = 0;
const rand = (a, b) => a + Math.random() * (b - a);
const clampRep = (r) => Math.max(0, Math.min(5, Math.round(r * 100) / 100));


function init() {
  return { ...loadSave(), customers: [], nextSpawn: performance.now() + 2000, toast: null, regMsg: null };
}

function moveToward(c, target, dt) {
  const dx = target.x - c.x, dy = target.y - c.y;
  const dist = Math.hypot(dx, dy);
  const step = (SPEED * dt) / 1000;
  if (dist <= step) return { ...c, x: target.x, y: target.y, moving: false, arrived: true };
  return { ...c, x: c.x + (dx / dist) * step, y: c.y + (dy / dist) * step, moving: true, arrived: false };
}

function tick(s, now, dt) {
  let shelves = s.shelves;
  let backroom = s.backroom;
  let lost = s.lost;
  let repu = s.rep;
  const editShelf = (i, patch) => {
    if (shelves === s.shelves) shelves = [...s.shelves];
    shelves[i] = { ...shelves[i], ...patch };
  };

  const line = s.customers.filter((c) => c.stage === "queue").sort((a, b) => a.queuedAt - b.queuedAt).map((c) => c.id);

  const customers = [];
  for (let c of s.customers) {
    if (c.stage === "shopping") {
      if (!c.target && (!c.pauseUntil || now > c.pauseUntil)) {
        if (c.wants.length === 0) {
          if (c.basket.length === 0) {
            c = { ...c, stage: "leaving", target: DOOR, mood: "mad", bubble: { text: "Nothing here...", kind: "bad", until: now + 1800 } };
            lost++;
            repu -= 0.1;
          } else {
            const ask = c.basket.reduce((t, b) => t + b.price, 0);
            const cost = c.basket.reduce((t, b) => t + ITEM_BY_ID[b.id].cost, 0);
            const askMin = c.basket.reduce((t, b) => t + ITEM_BY_ID[b.id].min, 0);
            const askMax = c.basket.reduce((t, b) => t + ITEM_BY_ID[b.id].max, 0);
            c = { ...c, stage: "queue", queuedAt: now, target: null, ask, cost, askMin, askMax, refusals: 0 };
          }
        } else {
          const want = c.wants[0];
          const slot = shelves.findIndex((sh) => sh.item === want && sh.count > 0);
          if (slot === -1) {
            c = { ...c, wants: c.wants.slice(1), bubble: { item: want, text: "?", kind: "missing", until: now + 1500 }, pauseUntil: now + 900 };
          } else {
            c = { ...c, target: slotSpot(slot), slot };
          }
        }
      }
      if (c.stage === "shopping" && c.target) {
        c = moveToward(c, c.target, dt);
        if (c.arrived) {
          if (!c.grabAt) c = { ...c, grabAt: now + 700 };
          else if (now >= c.grabAt) {
            const want = c.wants[0];
            const sh = shelves[c.slot];
            if (sh.item === want && sh.count > 0) {
              editShelf(c.slot, { count: sh.count - 1 });
              c = { ...c, basket: [...c.basket, { id: want, price: randomPrice(ITEM_BY_ID[want], CHAR_BY_ID[c.charId].bias) }] };
            } else {
              c = { ...c, bubble: { item: want, text: "?", kind: "missing", until: now + 1500 } };
            }
            c = { ...c, wants: c.wants.slice(1), target: null, grabAt: 0, arrived: false };
          }
        }
      }
    } else if (c.stage === "queue") {
      const k = line.indexOf(c.id);
      c = moveToward(c, queueSpot(k), dt);
      if (now - c.queuedAt > PATIENCE) {
        if (backroom === s.backroom) backroom = { ...s.backroom };
        for (const b of c.basket) backroom[b.id] = (backroom[b.id] || 0) + 1;
        lost++;
        repu -= 0.2;
        c = { ...c, stage: "leaving", target: DOOR, mood: "mad", basket: [], bubble: { text: "Forget it!", kind: "bad", until: now + 1800 } };
      }
    } else if (c.stage === "leaving") {
      c = moveToward(c, DOOR, dt);
      if (c.arrived) continue;
    }
    customers.push(c);
  }

  let nextSpawn = s.nextSpawn;
  if (now >= nextSpawn) {
    if (customers.length < MAX_IN_STORE) {
      const pool = ITEMS.filter((it) => s.unlocked[it.id]).map((it) => it.id);
      const n = 1 + Math.floor(Math.random() * 3);
      const wants = Array.from({ length: n }, () => pool[Math.floor(Math.random() * pool.length)]);
      let ch = pickCharacter();
      for (let tries = 0; tries < 5 && customers.some((x) => x.charId === ch.id); tries++) ch = pickCharacter();
      customers.push({
        id: ++uid, charId: ch.id, x: DOOR.x, y: DOOR.y, stage: "shopping", wants, basket: [],
        target: null, moving: false, mood: "happy", bubble: null, shakeUntil: 0
      });
    }
    nextSpawn = now + rand(4500, 8500) * (1.6 - s.rep * 0.2); // better rep = more customers
  }

  const toast = s.toast && now - s.toast.at < (s.toast.big ? 3200 : 2200) ? s.toast : null;
  return { ...s, customers, shelves, backroom, lost, rep: clampRep(repu), nextSpawn, toast };
}

function reducer(s, a) {
  const now = performance.now();
  switch (a.type) {
    case "tick":
      return tick(s, a.now, a.dt);

    case "order": {
      const it = ITEM_BY_ID[a.id];
      const total = it.cost * a.qty;
      if (s.money < total) return { ...s, toast: { text: "Not enough money!", at: now } };
      return {
        ...s,
        money: s.money - total,
        backroom: { ...s.backroom, [a.id]: s.backroom[a.id] + a.qty },
        toast: { text: `${a.qty} ${it.name} delivered to the backroom`, at: now }
      };
    }

    case "unlock": {
      const it = ITEM_BY_ID[a.id];
      if (s.money < it.unlock) return { ...s, toast: { text: "Not enough money!", at: now } };
      return { ...s, money: s.money - it.unlock, unlocked: { ...s.unlocked, [a.id]: true }, toast: { text: `${it.name} unlocked!`, at: now } };
    }

    case "stock": {
      const shelves = [...s.shelves];
      const backroom = { ...s.backroom };
      const sh = shelves[a.slot];
      if (sh.item && sh.item !== a.id && sh.count > 0) backroom[sh.item] += sh.count;
      const current = sh.item === a.id ? sh.count : 0;
      const add = Math.min(SHELF_CAPACITY - current, backroom[a.id]);
      backroom[a.id] -= add;
      shelves[a.slot] = { item: a.id, count: current + add };
      return { ...s, shelves, backroom };
    }

    case "clearShelf": {
      const shelves = [...s.shelves];
      const sh = shelves[a.slot];
      const backroom = { ...s.backroom };
      if (sh.item) backroom[sh.item] += sh.count;
      shelves[a.slot] = { item: null, count: 0 };
      return { ...s, shelves, backroom };
    }

    case "charge": {
      const line = s.customers.filter((c) => c.stage === "queue").sort((x, y) => x.queuedAt - y.queuedAt);
      const c = line[0];
      if (!c) return s;
      const typed = a.cents;
      const ratio = typed / c.ask;

      if (Math.random() > acceptChance(typed, c.ask)) {
        const refusals = (c.refusals || 0) + 1;
        if (refusals >= 2) {
          // second no = they walk out, items go back to the backroom
          const backroom = { ...s.backroom };
          for (const b of c.basket) backroom[b.id] += 1;
          return {
            ...s,
            backroom,
            lost: s.lost + 1,
            rep: clampRep(s.rep - 0.25),
            regMsg: { kind: "bad", text: "They stormed out!", at: now, done: true },
            customers: s.customers.map((x) => (x.id === c.id ? { ...x, stage: "leaving", target: DOOR, mood: "mad", basket: [], bubble: { text: "Rip-off!", kind: "bad", until: now + 1800 } } : x))
          };
        }
        return {
          ...s,
          rep: clampRep(s.rep - 0.1),
          regMsg: { kind: "bad", text: "No way! One more try...", at: now },
          customers: s.customers.map((x) => (x.id === c.id ? { ...x, refusals, shakeUntil: now + 450, bubble: { text: "No way!", kind: "bad", until: now + 1600 } } : x))
        };
      }

      let repDelta, bubble;
      if (ratio <= 0.9) { repDelta = 0.15; bubble = "What a deal!"; }
      else if (ratio <= 1.05) { repDelta = 0.05; bubble = "Thanks!"; }
      else { repDelta = -0.05; bubble = "Fine..."; }
      const profit = typed - c.cost;
      const isNew = !s.met.includes(c.charId);
      return {
        ...s,
        met: isNew ? [...s.met, c.charId] : s.met,
        toast: isNew ? { text: `New regular unlocked: ${CHAR_BY_ID[c.charId].name}!`, at: now, big: true } : s.toast,
        money: s.money + typed,
        served: s.served + 1,
        rep: clampRep(s.rep + repDelta),
        regMsg: { kind: profit >= 0 ? "good" : "warn", text: `Sold! +${money(typed)} (${profit >= 0 ? "profit" : "loss"} ${money(Math.abs(profit))})`, at: now, done: true },
        customers: s.customers.map((x) => (x.id === c.id ? { ...x, stage: "leaving", target: DOOR, basket: [], mood: ratio > 1.05 ? "meh" : "happy", bubble: { text: bubble, kind: ratio > 1.05 ? "" : "good", until: now + 1600 } } : x))
      };
    }

    case "decline": {
      const line = s.customers.filter((c) => c.stage === "queue").sort((x, y) => x.queuedAt - y.queuedAt);
      const c = line[0];
      if (!c) return s;
      const backroom = { ...s.backroom };
      for (const b of c.basket) backroom[b.id] += 1;
      return {
        ...s,
        backroom,
        rep: clampRep(s.rep - 0.05),
        regMsg: { kind: "warn", text: "Offer declined. Items back in stock.", at: now, done: true },
        customers: s.customers.map((x) => (x.id === c.id ? { ...x, stage: "leaving", target: DOOR, basket: [], mood: "meh", bubble: { text: "Hmph, fine.", kind: "", until: now + 1600 } } : x))
      };
    }

    case "clearRegMsg":
      return { ...s, regMsg: null };

    default:
      return s;
  }
}

export default function Game({ onExit }) {
  const [s, dispatch] = useReducer(reducer, null, init);
  const [modal, setModal] = useState(null);
  const last = useRef(performance.now());

  useEffect(() => {
    let raf;
    const loop = (t) => {
      const dt = Math.min(100, t - last.current);
      last.current = t;
      dispatch({ type: "tick", now: t, dt });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({ money: s.money, unlocked: s.unlocked, backroom: s.backroom, shelves: s.shelves, served: s.served, lost: s.lost, rep: s.rep, met: s.met }));
    } catch {}
  }, [s.money, s.unlocked, s.backroom, s.shelves, s.served, s.lost, s.rep, s.met]);

  const now = performance.now();
  const line = s.customers.filter((c) => c.stage === "queue").sort((a, b) => a.queuedAt - b.queuedAt);
  const allEmpty = s.shelves.every((sh) => sh.count === 0);
  const backroomList = ITEMS.filter((it) => s.backroom[it.id] > 0);

  const moodOf = (c) => {
    if (c.stage === "queue") {
      const left = 1 - (now - c.queuedAt) / PATIENCE;
      return left > 0.5 ? "happy" : left > 0.25 ? "meh" : "mad";
    }
    return c.mood;
  };

  return (
    <main className="game">
      <header className="topbar">
        <button className="icon-btn" onClick={onExit} aria-label="Back to title"><ArrowLeft size={22} /></button>
        <div className="money"><Coins size={22} aria-hidden="true" /><span>{money(s.money)}</span></div>
        <button className="icon-btn index-btn" onClick={() => setModal({ type: "index" })} aria-label="Customer index">
          <BookOpen size={20} />
          <span className="index-count">{s.met.length}/{CHARACTERS.length}</span>
        </button>
        <div className="rep" aria-label={`Reputation ${s.rep.toFixed(1)} of 5`}>
          {[0, 1, 2, 3, 4].map((i) => {
            const fill = Math.max(0, Math.min(1, s.rep - i));
            return (
              <span key={i} className="star">
                <Star size={15} className="star-bg" />
                <span className="star-fill" style={{ width: `${fill * 100}%` }}><Star size={15} fill="currentColor" /></span>
              </span>
            );
          })}
        </div>
      </header>

      <section className="store">
        <div className="wall" />
        <div className="floor" />

        <div className={`shelf-grid ${allEmpty ? "hint" : ""}`}>
          {s.shelves.map((sh, i) => {
            const it = sh.item ? ITEM_BY_ID[sh.item] : null;
            return (
              <button key={i} className="shelf-slot" onClick={() => setModal({ type: "shelf", slot: i })} aria-label={it ? `${it.name} shelf, ${sh.count} left` : "Empty shelf"}>
                <div className="shelf-items">
                  {it && sh.count > 0 ? (
                    Array.from({ length: sh.count }, (_, k) => <it.Icon key={k} size={17} color={it.color} strokeWidth={2.6} />)
                  ) : (
                    <span className="shelf-empty"><Plus size={14} /> {it ? "Restock" : "Stock"}</span>
                  )}
                </div>
                <div className="shelf-board" />
                {it && <span className="shelf-count">{sh.count}</span>}
              </button>
            );
          })}
        </div>
        {allEmpty && <div className="store-hint">Tap a shelf to stock it</div>}

        {s.customers.map((c) => <Customer key={c.id} c={c} now={now} mood={moodOf(c)} asking={line[0]?.id === c.id ? c.ask : null} />)}

        <div className="counter">
          <button className={`register ${line.length ? "ready" : ""}`} onClick={() => setModal({ type: "register" })} aria-label="Open register">
            <div className="reg-screen">{line.length ? `${line.length} IN LINE` : "READY"}</div>
            <div className="reg-body"><div className="reg-keys" /></div>
            <div className="reg-drawer" />
            {line.length > 0 && <span className="badge">{line.length}</span>}
          </button>
          <button className="phone-btn" onClick={() => setModal({ type: "phone" })} aria-label="Open supply phone">
            <Smartphone size={28} strokeWidth={2.2} />
            <span>Order</span>
          </button>
        </div>

        {s.toast && <div className={`game-toast ${s.toast.big ? "big" : ""}`} role="status">{s.toast.text}</div>}
      </section>

      <section className="backroom">
        <div className="backroom-title"><Warehouse size={16} aria-hidden="true" /> Backroom</div>
        <div className="backroom-items">
          {backroomList.length === 0 ? (
            <span className="backroom-empty"><Package size={14} aria-hidden="true" /> Empty. Order more on the phone.</span>
          ) : (
            backroomList.map((it) => (
              <span key={it.id} className="chip"><it.Icon size={16} color={it.color} strokeWidth={2.6} /> {s.backroom[it.id]}</span>
            ))
          )}
        </div>
      </section>

      {modal?.type === "phone" && (
        <PhoneModal s={s} onClose={() => setModal(null)} onOrder={(id, qty) => dispatch({ type: "order", id, qty })} onUnlock={(id) => dispatch({ type: "unlock", id })} />
      )}
      {modal?.type === "shelf" && (
        <ShelfModal
          s={s}
          slot={modal.slot}
          onClose={() => setModal(null)}
          onStock={(id) => dispatch({ type: "stock", slot: modal.slot, id })}
          onClear={() => dispatch({ type: "clearShelf", slot: modal.slot })}
        />
      )}
      {modal?.type === "index" && <IndexModal met={s.met} onClose={() => setModal(null)} />}
      {modal?.type === "register" && (
        <RegisterModal
          customer={line[0]}
          rep={s.rep}
          msg={s.regMsg}
          onClose={() => { setModal(null); dispatch({ type: "clearRegMsg" }); }}
          onCharge={(cents) => dispatch({ type: "charge", cents })}
          onDecline={() => dispatch({ type: "decline" })}
          onClearMsg={() => dispatch({ type: "clearRegMsg" })}
        />
      )}
    </main>
  );
}
