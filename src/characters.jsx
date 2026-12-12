// The 10 regulars of Bargain Market. Each has a fixed look, a rarity (how often they show up)
// and a haggle bias (cheapskates offer low, big spenders offer high).

export const CHARACTERS = [
  {
    id: "lily", name: "Little Lily", rarity: "Common", bias: 0,
    bio: "Spends her allowance one candy at a time.",
    look: { skin: "#ffd7c2", hair: "#e8a04a", hairStyle: "pigtails", outfit: "dress", shirt: "#ff7ab8", pants: "#ffd7c2", shoes: "#ff4f8b", acc: ["bow"], accColor: "#ff4f8b" }
  },
  {
    id: "jay", name: "Skater Jay", rarity: "Common", bias: 0,
    bio: "Rolls in, grabs a snack, rolls out.",
    look: { skin: "#c68642", hair: "#1c1c1c", hairStyle: "buzz", hat: "backcap", hatColor: "#ff5a5f", outfit: "hoodie", shirt: "#2bb36a", pants: "#3b4a6b", shoes: "#f2f2f2", acc: ["headphones"], accColor: "#222" }
  },
  {
    id: "mike", name: "Mailman Mike", rarity: "Common", bias: 0,
    bio: "Never late. Always hungry.",
    look: { skin: "#f1c27d", hair: "#5a3825", hairStyle: "short", hat: "mail", hatColor: "#2f5bb7", outfit: "uniform", shirt: "#3d6fd6", pants: "#24407f", shoes: "#1c1c1c", face: ["mustache"], faceColor: "#5a3825" }
  },
  {
    id: "bo", name: "Farmer Bo", rarity: "Common", bias: -1,
    bio: "Knows what an apple is really worth.",
    look: { skin: "#e0ac69", hair: "#8a5a2b", hairStyle: "short", hat: "straw", outfit: "overalls", shirt: "#d94a3d", pants: "#3e6fb0", shoes: "#5a3a26", face: ["beard"], faceColor: "#8a5a2b" }
  },
  {
    id: "rose", name: "Grandma Rose", rarity: "Uncommon", bias: -1,
    bio: "Remembers when milk cost a nickel.",
    look: { skin: "#ffe0bd", hair: "#c9c9d1", hairStyle: "bun", outfit: "cardigan", shirt: "#8a5cc7", pants: "#5a4a6a", shoes: "#3b2a4a", face: ["glasses"], acc: ["pearls"] }
  },
  {
    id: "zoe", name: "Gamer Zoe", rarity: "Uncommon", bias: 0,
    bio: "Fuel for an all-night stream.",
    look: { skin: "#f5d0b0", hair: "#9b5cff", hairStyle: "long", outfit: "tee", shirt: "#1e1e2e", shirtDetail: "#4ade80", pants: "#2c2c3e", shoes: "#9b5cff", acc: ["headset"], accColor: "#222" }
  },
  {
    id: "marco", name: "Chef Marco", rarity: "Uncommon", bias: 1,
    bio: "Only the finest croissants will do.",
    look: { skin: "#f1c27d", hair: "#2b1a12", hairStyle: "short", hat: "chef", outfit: "chef", shirt: "#ffffff", pants: "#2b2b2b", shoes: "#1c1c1c", face: ["mustache"], faceColor: "#2b1a12", acc: ["scarf"], accColor: "#e8343b" }
  },
  {
    id: "priya", name: "Professor Priya", rarity: "Uncommon", bias: 0,
    bio: "Calculates the exact fair price in her head.",
    look: { skin: "#a86b3c", hair: "#121212", hairStyle: "long", outfit: "suit", shirt: "#2a7f7a", pants: "#2a3a4a", shoes: "#3b2a1a", face: ["glasses"], acc: [] }
  },
  {
    id: "tony", name: "Big Tony", rarity: "Rare", bias: 1,
    bio: "Pays big. Expects respect.",
    look: { skin: "#8d5524", hair: "#111", hairStyle: "bald", outfit: "tank", shirt: "#f2f2f2", pants: "#2b2b2b", shoes: "#111", face: ["beard"], faceColor: "#111", acc: ["chain"] }
  },
  {
    id: "reginald", name: "Sir Reginald", rarity: "Legendary", bias: 1,
    bio: "Old money. Very old money.",
    look: { skin: "#ffe0bd", hair: "#e8e8e8", hairStyle: "short", hat: "top", hatColor: "#1a1a1a", outfit: "suit", shirt: "#3a2a5a", pants: "#1a1a2a", shoes: "#1a1a1a", face: ["monocle", "mustache"], faceColor: "#e8e8e8", acc: ["bowtie"], accColor: "#c0262c" }
  }
];

export const CHAR_BY_ID = Object.fromEntries(CHARACTERS.map((c) => [c.id, c]));

const WEIGHT = { Common: 10, Uncommon: 5, Rare: 2, Legendary: 0.7 };
export function pickCharacter() {
  const total = CHARACTERS.reduce((t, c) => t + WEIGHT[c.rarity], 0);
  let r = Math.random() * total;
  for (const c of CHARACTERS) {
    r -= WEIGHT[c.rarity];
    if (r <= 0) return c;
  }
  return CHARACTERS[0];
}

export const RARITY_COLOR = { Common: "#9aa3b5", Uncommon: "#4ade80", Rare: "#60a5fa", Legendary: "#ffc83d" };

/* ---------------- drawing ---------------- */

function HairBack({ style, hair }) {
  if (style === "long") return <path d="M 9 18 Q 8 5 20 5 Q 32 5 31 18 L 32.5 34 Q 27 32 27 26 L 13 26 Q 13 32 7.5 34 Z" fill={hair} />;
  if (style === "pigtails")
    return (
      <>
        <ellipse cx="7" cy="22" rx="3.5" ry="6" fill={hair} />
        <ellipse cx="33" cy="22" rx="3.5" ry="6" fill={hair} />
      </>
    );
  if (style === "bun") return <circle cx="20" cy="4.5" r="5" fill={hair} />;
  return null;
}

function HairFront({ style, hair, hatted }) {
  if (hatted) {
    // just sideburns under a hat
    if (style === "bald") return null;
    return (
      <>
        <path d="M 10 13 Q 10 19 11.5 21 L 12 14 Z" fill={hair} />
        <path d="M 30 13 Q 30 19 28.5 21 L 28 14 Z" fill={hair} />
      </>
    );
  }
  switch (style) {
    case "bald":
      return <ellipse cx="16" cy="10.5" rx="3" ry="1.6" fill="#fff" opacity=".25" />;
    case "buzz":
      return <path d="M 10.2 15 Q 10 6.5 20 6.5 Q 30 6.5 29.8 15 Q 26 10 20 10 Q 14 10 10.2 15 Z" fill={hair} opacity=".9" />;
    case "long":
    case "pigtails":
      return <path d="M 10 17 Q 9 6 20 6 Q 31 6 30 17 Q 28 11 22 10.5 Q 19 13 13 12.5 Q 11 14 10 17 Z" fill={hair} />;
    case "bun":
      return <path d="M 10 17 Q 9 7 20 7 Q 31 7 30 17 Q 26 11.5 20 11.5 Q 14 11.5 10 17 Z" fill={hair} />;
    default:
      return <path d="M 10 16 Q 9 6 20 6 Q 31 6 30 16 Q 28 10.5 23 10.5 Q 20 12 17 10.5 Q 12 10.5 10 16 Z" fill={hair} />;
  }
}

function Hat({ type, color }) {
  switch (type) {
    case "backcap":
      return (
        <>
          <path d="M 9.5 14 Q 9.5 5 20 5 Q 30.5 5 30.5 14 Z" fill={color} />
          <rect x="3" y="12" width="12" height="3" rx="1.5" fill={color} />
          <rect x="17" y="12" width="6" height="2" rx="1" fill="#fff6" />
        </>
      );
    case "mail":
      return (
        <>
          <path d="M 9.5 13 L 10.5 6 Q 20 3 29.5 6 L 30.5 13 Z" fill={color} />
          <rect x="8" y="12" width="24" height="3" rx="1.5" fill="#1c2f5f" />
          <rect x="17.5" y="7" width="5" height="3.5" rx=".8" fill="#ffc83d" />
        </>
      );
    case "straw":
      return (
        <>
          <ellipse cx="20" cy="12" rx="17" ry="3.5" fill="#e6c46a" />
          <path d="M 12 12 Q 12 3 20 3 Q 28 3 28 12 Z" fill="#edd07e" />
          <rect x="12" y="9.5" width="16" height="2.4" fill="#a0522d" />
        </>
      );
    case "chef":
      return (
        <>
          <circle cx="14" cy="3" r="5" fill="#fff" />
          <circle cx="20" cy="0" r="6" fill="#fff" />
          <circle cx="26" cy="3" r="5" fill="#fff" />
          <rect x="11" y="2" width="18" height="10" fill="#fff" />
          <rect x="10.5" y="10" width="19" height="3.5" rx="1" fill="#eceff5" />
        </>
      );
    case "top":
      return (
        <>
          <rect x="13" y="-7" width="14" height="17" rx="1" fill={color} />
          <rect x="13" y="5" width="14" height="2.5" fill="#c0262c" />
          <ellipse cx="20" cy="10.5" rx="13" ry="2.5" fill={color} />
        </>
      );
    default:
      return null;
  }
}

function Torso({ look }) {
  const { outfit, shirt, skin, shirtDetail } = look;
  const armColor = outfit === "tank" ? skin : shirt;
  const arms = (
    <>
      <g className="arm arm-l">
        <rect x="5" y="31" width="6" height="16" rx="3" fill={armColor} />
        <circle cx="8" cy="48" r="3" fill={skin} />
      </g>
      <g className="arm arm-r">
        <rect x="29" y="31" width="6" height="16" rx="3" fill={armColor} />
        <circle cx="32" cy="48" r="3" fill={skin} />
      </g>
    </>
  );
  let body;
  switch (outfit) {
    case "dress":
      body = (
        <>
          <rect x="11" y="29" width="18" height="15" rx="5" fill={shirt} />
          <path d="M 11 40 L 29 40 L 33 54 Q 20 57 7 54 Z" fill={shirt} />
          <path d="M 8 52 Q 20 55 32 52" stroke="#fff8" strokeWidth="1.2" fill="none" />
        </>
      );
      break;
    case "hoodie":
      body = (
        <>
          <path d="M 12.5 30.5 Q 20 23.5 27.5 30.5 Z" fill={shirt} />
          <path d="M 12.5 30.5 Q 20 23.5 27.5 30.5 Z" fill="#0002" />
          <rect x="10" y="29" width="20" height="21" rx="6" fill={shirt} />
          <rect x="14" y="41" width="12" height="6" rx="2" fill="#0002" />
          <path d="M 17.5 30 L 17 36 M 22.5 30 L 23 36" stroke="#fff" strokeWidth="1" strokeLinecap="round" />
        </>
      );
      break;
    case "overalls":
      body = (
        <>
          <rect x="10" y="29" width="20" height="21" rx="6" fill={shirt} />
          <rect x="13" y="36" width="14" height="14" rx="2" fill={look.pants} />
          <path d="M 13.5 30 L 14 37 M 26.5 30 L 26 37" stroke={look.pants} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="14.2" cy="37" r="1" fill="#ffc83d" />
          <circle cx="25.8" cy="37" r="1" fill="#ffc83d" />
          <rect x="17" y="39" width="6" height="4" rx="1" fill="#0002" />
        </>
      );
      break;
    case "cardigan":
      body = (
        <>
          <rect x="10" y="29" width="20" height="21" rx="6" fill={shirt} />
          <path d="M 16 29 L 20 37 L 24 29 Z" fill="#f4eef9" />
          <path d="M 20 37 L 20 50" stroke="#0003" strokeWidth="1" />
          {[40, 44, 48].map((y) => <circle key={y} cx="20" cy={y} r=".9" fill="#fff" />)}
        </>
      );
      break;
    case "suit":
      body = (
        <>
          <rect x="10" y="29" width="20" height="21" rx="6" fill={shirt} />
          <path d="M 16 29 L 20 39 L 24 29 Z" fill="#fff" />
          <path d="M 16 29 L 18.5 40 L 14 33 Z M 24 29 L 21.5 40 L 26 33 Z" fill="#0003" />
          <circle cx="20" cy="43" r=".9" fill="#0004" />
          <circle cx="20" cy="46.5" r=".9" fill="#0004" />
        </>
      );
      break;
    case "chef":
      body = (
        <>
          <rect x="10" y="29" width="20" height="21" rx="6" fill="#fff" stroke="#e1e4ec" strokeWidth=".6" />
          {[34, 39, 44].map((y) => (
            <g key={y}>
              <circle cx="16.5" cy={y} r=".9" fill="#c8ccd8" />
              <circle cx="23.5" cy={y} r=".9" fill="#c8ccd8" />
            </g>
          ))}
        </>
      );
      break;
    case "uniform":
      body = (
        <>
          <rect x="10" y="29" width="20" height="21" rx="6" fill={shirt} />
          <rect x="12.5" y="33" width="5" height="4" rx="1" fill="#0002" />
          <rect x="23" y="33" width="4" height="2.5" rx=".5" fill="#ffc83d" />
          <path d="M 11 30 L 29 47" stroke="#6b4a2a" strokeWidth="2.2" />
          <rect x="25" y="44" width="9" height="8" rx="2" fill="#8a5a33" />
          <rect x="25" y="44" width="9" height="3" rx="1.5" fill="#6b4526" />
        </>
      );
      break;
    case "tank":
      body = (
        <>
          <rect x="11" y="29" width="18" height="21" rx="5" fill={shirt} />
          <path d="M 14 29 Q 20 35 26 29" fill={skin} />
        </>
      );
      break;
    default: // tee
      body = (
        <>
          <rect x="10" y="29" width="20" height="21" rx="6" fill={shirt} />
          <path d="M 16 29 Q 20 33 24 29" fill="none" stroke="#0003" strokeWidth="1.5" />
          {shirtDetail && <path d="M 15 38 L 18 35 L 20 38 L 22 35 L 25 38 L 22 41 L 20 39 L 18 41 Z" fill={shirtDetail} />}
        </>
      );
  }
  return (
    <>
      {arms}
      {body}
    </>
  );
}

function Face({ look, mood }) {
  const f = look.face || [];
  const mouth =
    mood === "happy" ? "M 16.5 23 Q 20 26.5 23.5 23" :
    mood === "meh" ? "M 17 24 L 23 24" :
    "M 16.5 25.5 Q 20 22 23.5 25.5";
  return (
    <>
      {f.includes("beard") && <path d="M 10.3 17 Q 10.5 28 20 28.5 Q 29.5 28 29.7 17 Q 28 24 20 24.5 Q 12 24 10.3 17 Z" fill={look.faceColor} />}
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
      {mood === "happy" && !f.includes("beard") && (
        <>
          <circle cx="13.5" cy="21.5" r="1.6" fill="#ff8a8a" opacity=".45" />
          <circle cx="26.5" cy="21.5" r="1.6" fill="#ff8a8a" opacity=".45" />
        </>
      )}
      {f.includes("glasses") && (
        <g fill="none" stroke="#3b2a4a" strokeWidth=".9">
          <circle cx="16" cy="18" r="3" fill="#ffffff22" />
          <circle cx="24" cy="18" r="3" fill="#ffffff22" />
          <path d="M 19 18 L 21 18 M 13 17.5 L 10.5 16.5 M 27 17.5 L 29.5 16.5" />
        </g>
      )}
      {f.includes("monocle") && (
        <>
          <circle cx="24" cy="18" r="3.2" fill="#ffffff33" stroke="#d4a017" strokeWidth=".9" />
          <path d="M 26.5 20 Q 28 26 26 30" stroke="#d4a017" strokeWidth=".5" fill="none" />
        </>
      )}
      <path d={mouth} stroke={f.includes("beard") ? "#fff8" : "#2b1a4a"} strokeWidth="1.4" fill="none" strokeLinecap="round" />
      {f.includes("mustache") && (
        <path d="M 14.5 22 Q 17 20 20 21.6 Q 23 20 25.5 22 Q 23 23.6 20 22.6 Q 17 23.6 14.5 22 Z" fill={look.faceColor} />
      )}
    </>
  );
}

function Accessories({ look, layer }) {
  const a = look.acc || [];
  const c = look.accColor || "#222";
  if (layer === "neck") {
    return (
      <>
        {a.includes("pearls") && [15, 17, 19, 21, 23, 25].map((x, i) => <circle key={x} cx={x} cy={30 + Math.sin((i / 5) * Math.PI) * 2.5} r=".9" fill="#fffaf0" stroke="#d6cfc0" strokeWidth=".3" />)}
        {a.includes("chain") && <path d="M 14 29.5 Q 20 37 26 29.5" stroke="#f5c542" strokeWidth="1.3" fill="none" strokeDasharray="1.2 .6" />}
        {a.includes("scarf") && <path d="M 14 28.5 Q 20 32 26 28.5 L 26 31 Q 20 34.5 14 31 Z M 22 31 L 24 37 L 21 36.5 Z" fill={c} />}
        {a.includes("bowtie") && <path d="M 17 29.5 L 20 31 L 23 29.5 L 23 33 L 20 31.5 L 17 33 Z" fill={c} />}
      </>
    );
  }
  return (
    <>
      {(a.includes("headphones") || a.includes("headset")) && (
        <>
          <path d="M 9.5 17 Q 9 4.5 20 4.5 Q 31 4.5 30.5 17" stroke={c} strokeWidth="1.8" fill="none" />
          <rect x="7" y="14.5" width="4.5" height="7" rx="2" fill={c} />
          <rect x="28.5" y="14.5" width="4.5" height="7" rx="2" fill={c} />
          {a.includes("headset") && <path d="M 9.5 21 Q 11 26 16 25" stroke={c} strokeWidth="1.2" fill="none" />}
          {a.includes("headset") && <circle cx="16" cy="25" r="1.2" fill="#4ade80" />}
        </>
      )}
      {a.includes("bow") && (
        <path d="M 24 7 L 28 4.5 L 28 10.5 Z M 24 7 L 20 4.5 L 20 10.5 Z" fill={c} stroke="#0002" strokeWidth=".4" />
      )}
    </>
  );
}

export function Person({ look, mood = "happy", walking = false, className = "" }) {
  const hatted = !!look.hat;
  const legColor = look.outfit === "dress" ? look.skin : look.pants;
  return (
    <svg viewBox="0 -8 40 80" className={`person ${walking ? "walking" : ""} ${className}`} aria-hidden="true">
      <ellipse cx="20" cy="70" rx="11" ry="2.2" fill="#0002" />
      <g className="leg leg-l">
        <rect x="13" y="46" width="6" height="20" rx="2.5" fill={legColor} />
        <rect x="11.5" y="64" width="8" height="4" rx="2" fill={look.shoes} />
      </g>
      <g className="leg leg-r">
        <rect x="21" y="46" width="6" height="20" rx="2.5" fill={legColor} />
        <rect x="20.5" y="64" width="8" height="4" rx="2" fill={look.shoes} />
      </g>
      <HairBack style={look.hairStyle} hair={look.hair} />
      <Torso look={look} />
      <rect x="17.5" y="25" width="5" height="5" fill={look.skin} />
      <Accessories look={look} layer="neck" />
      <circle cx="20" cy="17" r="10" fill={look.skin} />
      <circle cx="10.2" cy="18" r="1.8" fill={look.skin} />
      <circle cx="29.8" cy="18" r="1.8" fill={look.skin} />
      <HairFront style={look.hairStyle} hair={look.hair} hatted={hatted} />
      <Face look={look} mood={mood} />
      <Hat type={look.hat} color={look.hatColor} />
      <Accessories look={look} layer="head" />
    </svg>
  );
}
