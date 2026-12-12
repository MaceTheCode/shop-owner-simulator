import { useEffect, useState } from "react";
import { X, Lock, Delete, Smartphone, Truck, PackageOpen, Trash2, ReceiptText } from "lucide-react";
import { ITEMS, ITEM_BY_ID, BOX_SIZE, SHELF_CAPACITY, money, acceptChance } from "./items.js";

function Sheet({ title, icon, onClose, children, className = "" }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className={`sheet ${className}`} onClick={(e) => e.stopPropagation()} role="dialog" aria-label={title}>
        <div className="sheet-head">
          <h3>{icon}{title}</h3>
          <button className="close-btn" onClick={onClose} aria-label="Close"><X size={20} /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

/* ---------- Supply phone ---------- */
export function PhoneModal({ s, onClose, onOrder, onUnlock }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="phone" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Supply phone">
        <div className="phone-notch" />
        <div className="phone-screen">
          <div className="phone-head">
            <div>
              <div className="app-name"><Truck size={18} aria-hidden="true" /> QuickSupply</div>
              <div className="app-sub">Instant delivery to your backroom</div>
            </div>
            <button className="close-btn light" onClick={onClose} aria-label="Close"><X size={20} /></button>
          </div>
          <div className="phone-balance">Balance <strong>{money(s.money)}</strong></div>
          <ul className="catalog">
            {ITEMS.map((it) => {
              const unlocked = s.unlocked[it.id];
              const box = it.cost * BOX_SIZE;
              return (
                <li key={it.id} className={`cat-row ${unlocked ? "" : "locked"}`}>
                  <div className="cat-icon" style={{ color: unlocked ? it.color : undefined }}>
                    {unlocked ? <it.Icon size={24} strokeWidth={2.4} /> : <Lock size={20} />}
                  </div>
                  <div className="cat-info">
                    <strong>{it.name}</strong>
                    <small>Sells {money(it.min)} to {money(it.max)}</small>
                    {unlocked && <small>You have {s.backroom[it.id]} in back</small>}
                  </div>
                  {unlocked ? (
                    <div className="cat-buttons">
                      <button className="buy-btn" disabled={s.money < box} onClick={() => onOrder(it.id, BOX_SIZE)}>
                        x{BOX_SIZE} {money(box)}
                      </button>
                      <button className="buy-btn alt" disabled={s.money < box * 2} onClick={() => onOrder(it.id, BOX_SIZE * 2)}>
                        x{BOX_SIZE * 2} {money(box * 2)}
                      </button>
                    </div>
                  ) : (
                    <button className="buy-btn" disabled={s.money < it.unlock} onClick={() => onUnlock(it.id)}>
                      Unlock {money(it.unlock)}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ---------- Shelf stocking ---------- */
export function ShelfModal({ s, slot, onClose, onStock, onClear }) {
  const sh = s.shelves[slot];
  const current = sh.item ? ITEM_BY_ID[sh.item] : null;
  const options = ITEMS.filter((it) => s.backroom[it.id] > 0);

  return (
    <Sheet title={`Shelf ${slot + 1}`} icon={<PackageOpen size={20} aria-hidden="true" />} onClose={onClose}>
      {current ? (
        <div className="shelf-current">
          <div className="cat-icon" style={{ color: current.color }}><current.Icon size={26} strokeWidth={2.4} /></div>
          <div className="cat-info">
            <strong>{current.name}</strong>
            <small>{sh.count} / {SHELF_CAPACITY} on shelf</small>
          </div>
          {sh.count < SHELF_CAPACITY && s.backroom[current.id] > 0 && (
            <button className="buy-btn" onClick={() => onStock(current.id)}>Fill up</button>
          )}
          <button className="icon-btn danger" onClick={onClear} aria-label="Empty this shelf"><Trash2 size={18} /></button>
        </div>
      ) : (
        <p className="sheet-note">This shelf is empty. Pick something from your backroom.</p>
      )}

      <h4 className="sheet-sub">{current ? "Swap to" : "Stock with"}</h4>
      {options.length === 0 ? (
        <p className="sheet-note">Your backroom is empty. Order items on the phone first.</p>
      ) : (
        <div className="stock-grid">
          {options.map((it) => (
            <button key={it.id} className={`stock-opt ${current?.id === it.id ? "selected" : ""}`} onClick={() => { onStock(it.id); onClose(); }}>
              <it.Icon size={28} color={it.color} strokeWidth={2.4} />
              <strong>{it.name}</strong>
              <small>{s.backroom[it.id]} in back</small>
            </button>
          ))}
        </div>
      )}
    </Sheet>
  );
}

/* ---------- Register keypad ---------- */
const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "back"];

export function RegisterModal({ customer, msg, onClose, onCharge, onClearMsg }) {
  const [input, setInput] = useState("");

  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => {
      if (msg.done) setInput("");
      onClearMsg();
    }, msg.done ? 1400 : 1500);
    return () => clearTimeout(t);
  }, [msg]);

  const press = (k) => {
    if (msg?.done) return;
    if (k === "back") return setInput((v) => v.slice(0, -1));
    setInput((v) => {
      if (k === "." && v.includes(".")) return v;
      if (v.includes(".") && v.split(".")[1].length >= 2) return v;
      if (v.replace(".", "").length >= 6) return v;
      if (k === "." && v === "") return "0.";
      return v + k;
    });
  };

  const quick = (pct) => {
    if (!customer || msg?.done) return;
    const cents = Math.round((customer.ask * pct) / 100 / 5) * 5; // round to 5c
    setInput((cents / 100).toFixed(2));
  };

  const cents = Math.round((parseFloat(input) || 0) * 100);
  const profit = customer ? cents - customer.cost : 0;
  const chance = customer && cents > 0 ? acceptChance(cents, customer.ask) : null;

  return (
    <Sheet title="Register" icon={<ReceiptText size={20} aria-hidden="true" />} onClose={onClose} className="register-sheet">
      {!customer && !msg ? (
        <p className="sheet-note center">No one is in line right now.</p>
      ) : (
        <>
          {customer && (
            <div className="receipt">
              <div className="receipt-items">
                {customer.basket.map((b, i) => {
                  const it = ITEM_BY_ID[b.id];
                  return <span key={i} className="receipt-chip"><it.Icon size={16} color={it.color} strokeWidth={2.6} /> {it.name}</span>;
                })}
              </div>
              <div className="offer-row">
                <span>They're offering</span>
                <strong>{money(customer.ask)}</strong>
              </div>
              <div className="cost-row">
                <span>Your cost</span>
                <span>{money(customer.cost)}</span>
              </div>
              {customer.refusals > 0 && <div className="warn-row">They already said no once. Careful!</div>}
            </div>
          )}

          <div className={`reg-display ${msg ? msg.kind : ""}`}>
            {msg ? msg.text : <>${input || "0.00"}</>}
          </div>

          {customer && !msg && cents > 0 && (
            <div className="reg-preview">
              <span className={profit >= 0 ? "pos" : "neg"}>{profit >= 0 ? "Profit" : "Loss"} {money(Math.abs(profit))}</span>
              <span className={chance === 1 ? "pos" : chance >= 0.5 ? "mid" : "neg"}>
                {chance === 1 ? "They'll take it" : chance === 0 ? "No chance" : `${Math.round(chance * 100)}% they agree`}
              </span>
            </div>
          )}

          <div className="quick-row">
            <button className="quick-btn low" onClick={() => quick(75)} disabled={!customer}>
              <small>Lowball</small>75%
            </button>
            <button className="quick-btn mid" onClick={() => quick(100)} disabled={!customer}>
              <small>Their price</small>100%
            </button>
            <button className="quick-btn high" onClick={() => quick(125)} disabled={!customer}>
              <small>Highball</small>125%
            </button>
          </div>

          <div className="keypad">
            {KEYS.map((k) => (
              <button key={k} className={`key ${k === "back" ? "key-back" : ""}`} onClick={() => press(k)} aria-label={k === "back" ? "Backspace" : k}>
                {k === "back" ? <Delete size={22} /> : k}
              </button>
            ))}
          </div>
          <button className="charge-btn" disabled={!customer || !input || cents <= 0 || !!msg?.done} onClick={() => onCharge(cents)}>
            Charge {input ? money(cents) : ""}
          </button>
        </>
      )}
    </Sheet>
  );
}
