import { useState, useEffect, useRef } from "react";

const PACKAGES = [
  {
    id: "whimsical",
    name: "Whimsical Celebration",
    emoji: "🌈",
    color: "#7EC8E3",
    bgColor: "#E8F7FC",
    weekdayRate: 350,
    weekendRate: 350,
    minGuests: 10,
    weekendMin: 15,
    playTime: "1.5 Hour",
    roomTime: "30 Minutes",
    freeAdult: "All Adults",
    includes: [
      "Child's Meal & Drinks",
      "Socks",
      "Birthday Sticker",
      "Dance Time (with Humbleboo & Tumbleboo)",
      "E-Invite",
      "Decoration (Boo Boo Laand Theme)",
      "Themed Center Pieces (Boo Boo Laand Theme)",
      "Custom Balloon Arch (Boo Boo Laand Theme)",
      "Face Paint (Celebrant Only)",
      "Popcorn",
      "Custom Balloon Setup (Celebrant Only)",
    ],
    excludes: ["Photographer", "Welcome Sign", "Café Table Reservation", "Adults Food", "Workshop"],
  },
  {
    id: "legendary",
    name: "Legendary Celebration",
    emoji: "👑",
    color: "#F9A826",
    bgColor: "#FFF8E8",
    weekdayRate: 680,
    weekendRate: 680,
    minGuests: 15,
    weekendMin: 15,
    playTime: "1.5 Hour",
    roomTime: "1 Hour",
    freeAdult: "All Adults",
    includes: [
      "Child's Meal & Drinks",
      "Socks",
      "Birthday Sticker",
      "Dance Time (with Humbleboo & Tumbleboo)",
      "E-Invite",
      "Decoration (Custom Theme)",
      "Themed Center Pieces (Custom Theme)",
      "Custom Balloon Arch (Custom Theme)",
      "Face Paint",
      "Popcorn",
      "Makeover Station",
      "Photographer",
      "Welcome Sign at Reception",
      "Café Table Reservation",
      "Adults Food (1 Platter)",
      "Workshop",
    ],
    excludes: [],
  },
  {
    id: "build",
    name: "Build Your Own Celebration",
    emoji: "🎨",
    color: "#B57BFF",
    bgColor: "#F5EEFF",
    weekdayRate: 240,
    weekendRate: 280,
    minGuests: 10,
    weekendMin: 15,
    playTime: "1.5 Hour",
    roomTime: "30 Minutes",
    freeAdult: "1 Adult per Child",
    includes: [
      "Child's Meal & Drinks",
      "Socks",
      "Birthday Sticker",
      "Dance Time",
      "E-Invite",
      "Decoration (Boo Boo Laand Theme)",
      "Themed Center Pieces (Boo Boo Laand Theme)",
      "Custom Balloon Arch (Boo Boo Laand Theme)",
    ],
    excludes: ["Face Paint", "Popcorn", "Custom Balloon Setup", "Photographer", "Welcome Sign", "Café Table Reservation", "Adults Food", "Workshop"],
  },
  {
    id: "royal",
    name: "The Lil' Royal's Celebration",
    emoji: "✨",
    color: "#FF7BAC",
    bgColor: "#FFF0F6",
    weekdayRate: null,
    weekendRate: null,
    minGuests: null,
    weekendMin: null,
    playTime: "Exclusive",
    roomTime: "Entire Venue",
    freeAdult: "All Adults",
    priceOnRequest: true,
    includes: [
      "Full venue buyout",
      "Entire Boo Boo Laand reserved just for you",
      "All amenities included",
      "Custom everything",
      "Premium experience",
    ],
    excludes: [],
  },
];

const ADDONS = [
  {
    category: "Room Upgrade",
    color: "#7EC8E3",
    items: [
      { id: "themed_panels", name: "Themed Panels & Flooring", price: 4500 },
    ],
  },
  {
    category: "📸 Photo & Video",
    color: "#F9A826",
    items: [
      { id: "photographer", name: "Photographer – 50 Edited Photos", price: 1200 },
      { id: "videographer", name: "Videographer – 4×3 min video", price: 1500 },
      { id: "photo_video", name: "Photo & Video Package", price: 2500 },
      { id: "extra_photos", name: "50 Additional Edited Photos", price: 500 },
    ],
  },
  {
    category: "🎭 Character Appearances",
    color: "#B57BFF",
    items: [
      { id: "char1", name: "Interactive Show – 1 Character (+30 min room)", price: 3000 },
      { id: "char2", name: "Interactive Show – 2 Characters (+30 min room)", price: 5000 },
      { id: "char3", name: "Interactive Show – 3 Characters (+30 min room)", price: 7000 },
      { id: "mascot", name: "Mascot Appearance", price: 1000 },
    ],
  },
  {
    category: "🎪 Shows",
    color: "#FF7BAC",
    items: [
      { id: "magic", name: "Boo Boo Laand Magic Show (+30 min room)", price: 1800 },
      { id: "icecream", name: "The Ice Cream Wonderland (+30 min room)", price: 3000 },
      { id: "extra_icecream", name: "Extra Ice Cream Cup (per child)", price: 70 },
      { id: "electric", name: "Electric Wonders Live (+30 min room)", price: 4000 },
      { id: "crazy_kitchen", name: "The Crazy Kitchen Show (+30 min room)", price: 4000 },
      { id: "wonderlab", name: "The Wonderlab Show (+30 min room)", price: 4000 },
    ],
  },
  {
    category: "🎂 Birthday Workshops",
    color: "#5CC8A8",
    items: [
      { id: "cookie", name: "Cookie Decorating Workshop", price: 120 },
      { id: "donut", name: "Donut Decorating Workshop", price: 120 },
      { id: "canvas", name: "Canvas Making", price: null },
      { id: "slime", name: "Slime Making Workshop", price: null },
    ],
  },
  {
    category: "🎈 Decorations",
    color: "#FF9F5B",
    items: [
      { id: "balloon_arch", name: "Balloon Arch (8 meters)", price: 960 },
      { id: "balloon_col", name: "Balloon Column (per column)", price: 150 },
      { id: "backdrop", name: "Backdrop (per piece)", price: 400 },
      { id: "center_pieces", name: "Themed Center Pieces", price: null },
      { id: "welcome_sign", name: "Large Welcome Signage", price: null },
    ],
  },
  {
    category: "💄 Makeover Experience",
    color: "#FF7BAC",
    items: [
      { id: "makeover_station", name: "Makeover Station (+30 min play)", price: 1600 },
      { id: "princess", name: "Full Princess Experience", price: 470 },
      { id: "hair_std", name: "Hair Braiding – Standard", price: 100 },
      { id: "hair_ext", name: "Hair Braiding with Extensions", price: 140 },
      { id: "hair_mini", name: "Mini Hair Braiding", price: 50 },
      { id: "face_paint", name: "Face Paint", price: 45 },
      { id: "face_gems", name: "Face Gems", price: 45 },
      { id: "press_nails", name: "Press-on Nails", price: 45 },
      { id: "tattoo", name: "Temporary Tattoo", price: 25 },
    ],
  },
];

// Simple audio context for sounds
function playSound(type) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
    if (type === "select") {
      osc.frequency.setValueAtTime(523, ctx.currentTime);
      osc.frequency.setValueAtTime(659, ctx.currentTime + 0.1);
      osc.frequency.setValueAtTime(784, ctx.currentTime + 0.2);
    } else if (type === "click") {
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.setValueAtTime(550, ctx.currentTime + 0.08);
    } else if (type === "start") {
      osc.frequency.setValueAtTime(330, ctx.currentTime);
      osc.frequency.setValueAtTime(440, ctx.currentTime + 0.1);
      osc.frequency.setValueAtTime(550, ctx.currentTime + 0.2);
      osc.frequency.setValueAtTime(660, ctx.currentTime + 0.3);
    }
    osc.start();
    osc.stop(ctx.currentTime + 0.35);
  } catch (e) {}
}

function Confetti({ active }) {
  const colors = ["#7EC8E3", "#F9A826", "#FF7BAC", "#B57BFF", "#5CC8A8", "#FF9F5B"];
  const pieces = Array.from({ length: 24 }, (_, i) => i);
  if (!active) return null;
  return (
    <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 9999, overflow: "hidden" }}>
      {pieces.map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${Math.random() * 100}%`,
            top: "-20px",
            width: `${8 + Math.random() * 8}px`,
            height: `${8 + Math.random() * 8}px`,
            borderRadius: Math.random() > 0.5 ? "50%" : "2px",
            backgroundColor: colors[i % colors.length],
            animation: `confettiFall ${1.5 + Math.random() * 2}s ease-in forwards`,
            animationDelay: `${Math.random() * 0.8}s`,
            transform: `rotate(${Math.random() * 360}deg)`,
          }}
        />
      ))}
    </div>
  );
}

function FloatingBubbles() {
  return (
    <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      {[...Array(8)].map((_, i) => (
        <div key={i} style={{
          position: "absolute",
          borderRadius: "50%",
          background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.6), transparent)`,
          border: `2px solid rgba(255,255,255,0.3)`,
          width: `${40 + i * 20}px`,
          height: `${40 + i * 20}px`,
          left: `${10 + i * 12}%`,
          bottom: "-100px",
          animation: `floatUp ${8 + i * 2}s ease-in-out infinite`,
          animationDelay: `${i * 1.2}s`,
          opacity: 0.4,
        }} />
      ))}
    </div>
  );
}

function PriceBar({ pkg, kidCount, addons, isWeekend }) {
  const baseRate = pkg ? (isWeekend ? pkg.weekendRate : pkg.weekdayRate) : 0;
  const baseTotal = baseRate ? baseRate * kidCount : 0;
  const addonsTotal = addons.reduce((sum, id) => {
    for (const cat of ADDONS) {
      const item = cat.items.find(i => i.id === id);
      if (item && item.price) return sum + item.price;
    }
    return sum;
  }, 0);
  const total = baseTotal + addonsTotal;

  return (
    <div style={{
      position: "fixed",
      right: "24px",
      top: "50%",
      transform: "translateY(-50%)",
      background: "white",
      borderRadius: "24px",
      padding: "20px",
      boxShadow: "0 8px 40px rgba(0,0,0,0.15)",
      minWidth: "200px",
      zIndex: 100,
      border: "3px solid #F9A826",
      fontFamily: "'Nunito', sans-serif",
    }}>
      <div style={{ textAlign: "center", marginBottom: "12px" }}>
        <span style={{ fontSize: "28px" }}>🧮</span>
        <div style={{ fontWeight: 900, fontSize: "14px", color: "#444", marginTop: "4px" }}>TOTAL ESTIMATE</div>
      </div>
      {pkg ? (
        <>
          <div style={{ fontSize: "12px", color: "#888", marginBottom: "4px" }}>📦 Package</div>
          <div style={{ fontSize: "13px", fontWeight: 700, color: "#333", marginBottom: "8px", lineHeight: 1.3 }}>{pkg.name}</div>
          {!pkg.priceOnRequest && (
            <>
              <div style={{ fontSize: "12px", color: "#888" }}>👧 {kidCount} children</div>
              <div style={{ fontSize: "12px", color: "#888", marginBottom: "8px" }}>× {baseRate} AED</div>
              <div style={{ background: "#FFF8E8", borderRadius: "12px", padding: "8px", marginBottom: "8px" }}>
                <div style={{ fontSize: "12px", color: "#888" }}>Base</div>
                <div style={{ fontWeight: 800, fontSize: "18px", color: "#F9A826" }}>{baseTotal.toLocaleString()} AED</div>
              </div>
            </>
          )}
          {addonsTotal > 0 && (
            <div style={{ background: "#F5EEFF", borderRadius: "12px", padding: "8px", marginBottom: "8px" }}>
              <div style={{ fontSize: "12px", color: "#888" }}>Add-ons</div>
              <div style={{ fontWeight: 800, fontSize: "18px", color: "#B57BFF" }}>+{addonsTotal.toLocaleString()} AED</div>
            </div>
          )}
          {!pkg.priceOnRequest && (
            <div style={{ background: "linear-gradient(135deg, #F9A826, #FF7BAC)", borderRadius: "14px", padding: "12px", textAlign: "center" }}>
              <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.8)", fontWeight: 700 }}>TOTAL</div>
              <div style={{ fontWeight: 900, fontSize: "22px", color: "white" }}>{total.toLocaleString()} AED</div>
            </div>
          )}
          {pkg.priceOnRequest && (
            <div style={{ background: "linear-gradient(135deg, #FF7BAC, #B57BFF)", borderRadius: "14px", padding: "12px", textAlign: "center" }}>
              <div style={{ fontWeight: 900, fontSize: "14px", color: "white" }}>Price on Request ✨</div>
            </div>
          )}
        </>
      ) : (
        <div style={{ textAlign: "center", color: "#bbb", fontSize: "13px", padding: "8px 0" }}>
          Select a package<br/>to see pricing 🎈
        </div>
      )}
      <div style={{ marginTop: "10px", textAlign: "center", fontSize: "10px", color: "#bbb" }}>
        {isWeekend ? "Weekend rate" : "Weekday rate"}
      </div>
    </div>
  );
}

export default function App() {
  const [step, setStep] = useState(0); // 0=welcome, 1=packages, 2=addons
  const [selectedPkg, setSelectedPkg] = useState(null);
  const [kidCount, setKidCount] = useState(10);
  const [isWeekend, setIsWeekend] = useState(false);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [confetti, setConfetti] = useState(false);
  const [animating, setAnimating] = useState(false);

  const pkg = PACKAGES.find(p => p.id === selectedPkg);

  const triggerConfetti = () => {
    setConfetti(true);
    setTimeout(() => setConfetti(false), 3000);
  };

  const goToStep = (s) => {
    setAnimating(true);
    setTimeout(() => {
      setStep(s);
      setAnimating(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 250);
  };

  const handleSelectPkg = (pkgId) => {
    const p = PACKAGES.find(x => x.id === pkgId);
    setSelectedPkg(pkgId);
    if (p?.minGuests) setKidCount(p.minGuests);
    playSound("select");
    triggerConfetti();
  };

  const toggleAddon = (id) => {
    playSound("click");
    setSelectedAddons(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const styles = `
    @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Fredoka+One&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Nunito', sans-serif; }
    @keyframes confettiFall {
      0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
      100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
    }
    @keyframes floatUp {
      0% { transform: translateY(0) scale(1); opacity: 0.4; }
      50% { opacity: 0.6; }
      100% { transform: translateY(-110vh) scale(1.5); opacity: 0; }
    }
    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-12px); }
    }
    @keyframes wiggle {
      0%, 100% { transform: rotate(-3deg); }
      50% { transform: rotate(3deg); }
    }
    @keyframes fadeSlideUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes popIn {
      0% { transform: scale(0.8); opacity: 0; }
      70% { transform: scale(1.05); }
      100% { transform: scale(1); opacity: 1; }
    }
    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.04); }
    }
    @keyframes starSpin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    .start-btn {
      background: linear-gradient(135deg, #F9A826, #FF7BAC);
      color: white;
      border: none;
      padding: 20px 60px;
      border-radius: 50px;
      font-size: 24px;
      font-weight: 900;
      font-family: 'Fredoka One', cursive;
      cursor: pointer;
      box-shadow: 0 8px 30px rgba(249,168,38,0.5);
      letter-spacing: 1px;
      transition: transform 0.15s, box-shadow 0.15s;
      animation: pulse 2s ease-in-out infinite;
    }
    .start-btn:hover { transform: scale(1.06); box-shadow: 0 12px 40px rgba(249,168,38,0.7); }
    .pkg-card {
      border-radius: 28px;
      padding: 28px;
      cursor: pointer;
      transition: transform 0.2s, box-shadow 0.2s;
      position: relative;
      overflow: hidden;
      border: 3px solid transparent;
    }
    .pkg-card:hover { transform: translateY(-6px) scale(1.01); }
    .pkg-card.selected { border-width: 4px; }
    .addon-item {
      border-radius: 16px;
      padding: 14px 18px;
      cursor: pointer;
      transition: transform 0.15s, box-shadow 0.15s;
      border: 2.5px solid transparent;
      background: white;
      margin-bottom: 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .addon-item:hover { transform: scale(1.02); }
    .addon-item.selected { box-shadow: 0 4px 20px rgba(0,0,0,0.12); }
    .counter-btn {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: none;
      font-size: 20px;
      font-weight: 900;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.1s;
    }
    .counter-btn:hover { transform: scale(1.15); }
    .nav-btn {
      border: none;
      border-radius: 50px;
      padding: 14px 36px;
      font-size: 17px;
      font-weight: 800;
      font-family: 'Nunito', sans-serif;
      cursor: pointer;
      transition: transform 0.15s, box-shadow 0.15s;
    }
    .nav-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.2); }
  `;

  const contentStyle = {
    opacity: animating ? 0 : 1,
    transition: "opacity 0.25s ease",
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: step === 0 
        ? "linear-gradient(160deg, #A8E6F0 0%, #C5F0D0 40%, #FFE5B0 80%, #FFD0E8 100%)"
        : step === 1 
        ? "linear-gradient(160deg, #E8F7FC 0%, #FFF5E8 50%, #F5EEFF 100%)"
        : "linear-gradient(160deg, #FFF0F6 0%, #F5EEFF 50%, #E8F7FC 100%)",
      position: "relative",
      fontFamily: "'Nunito', sans-serif",
    }}>
      <style>{styles}</style>
      <Confetti active={confetti} />
      <FloatingBubbles />

      {/* Price Bar - visible after package selection */}
      {step >= 1 && (
        <PriceBar pkg={pkg} kidCount={kidCount} addons={selectedAddons} isWeekend={isWeekend} />
      )}

      <div style={{ ...contentStyle, minHeight: "100vh" }}>

        {/* ===== STEP 0: WELCOME ===== */}
        {step === 0 && (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "100vh", padding: "40px 20px", textAlign: "center" }}>
            <div style={{ animation: "bounce 2.5s ease-in-out infinite", fontSize: "80px", marginBottom: "20px" }}>🎂</div>
            <div style={{ fontFamily: "'Fredoka One', cursive", fontSize: "clamp(20px, 4vw, 28px)", color: "#6B4EFF", letterSpacing: "4px", marginBottom: "8px", opacity: 0.8 }}>
              BOO BOO LAAND
            </div>
            <h1 style={{
              fontFamily: "'Fredoka One', cursive",
              fontSize: "clamp(42px, 8vw, 80px)",
              lineHeight: 1.1,
              marginBottom: "12px",
              background: "linear-gradient(135deg, #7EC8E3, #B57BFF, #FF7BAC)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Birthday<br/>Celebrations! 🎉
            </h1>
            <p style={{
              fontSize: "clamp(16px, 2.5vw, 22px)",
              color: "#666",
              maxWidth: "480px",
              lineHeight: 1.6,
              marginBottom: "40px",
              fontWeight: 600,
            }}>
              Let's plan the most magical birthday party your little one will never forget! ✨🌈
            </p>
            <div style={{ display: "flex", gap: "16px", alignItems: "center", marginBottom: "32px", flexWrap: "wrap", justifyContent: "center" }}>
              <label style={{ display: "flex", alignItems: "center", gap: "8px", background: "white", borderRadius: "20px", padding: "10px 20px", cursor: "pointer", fontWeight: 700, color: "#555", boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}>
                <input type="radio" name="daytype" checked={!isWeekend} onChange={() => setIsWeekend(false)} />
                ☀️ Weekday
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: "8px", background: "white", borderRadius: "20px", padding: "10px 20px", cursor: "pointer", fontWeight: 700, color: "#555", boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}>
                <input type="radio" name="daytype" checked={isWeekend} onChange={() => setIsWeekend(true)} />
                🎊 Weekend
              </label>
            </div>
            <button className="start-btn" onClick={() => { playSound("start"); goToStep(1); }}>
              Let's Party! 🚀
            </button>
            <div style={{ marginTop: "48px", display: "flex", gap: "24px", fontSize: "36px", animation: "wiggle 3s ease-in-out infinite" }}>
              🦄 🎈 🌟 🎠 🍭
            </div>
          </div>
        )}

        {/* ===== STEP 1: PACKAGES ===== */}
        {step === 1 && (
          <div style={{ maxWidth: "860px", margin: "0 auto", padding: "40px 20px 40px 20px" }}>
            <div style={{ textAlign: "center", marginBottom: "36px", animation: "fadeSlideUp 0.5s ease" }}>
              <div style={{ fontSize: "48px", marginBottom: "8px" }}>🎁</div>
              <h2 style={{ fontFamily: "'Fredoka One', cursive", fontSize: "clamp(28px, 5vw, 46px)", color: "#333", marginBottom: "8px" }}>
                Choose Your Package
              </h2>
              <p style={{ color: "#888", fontWeight: 600, fontSize: "16px" }}>
                Pick the perfect celebration for your little star! ⭐
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "20px" }}>
              {PACKAGES.map((p, idx) => (
                <div
                  key={p.id}
                  className={`pkg-card ${selectedPkg === p.id ? "selected" : ""}`}
                  style={{
                    background: selectedPkg === p.id
                      ? `linear-gradient(135deg, ${p.bgColor}, white)`
                      : "white",
                    borderColor: selectedPkg === p.id ? p.color : "transparent",
                    boxShadow: selectedPkg === p.id
                      ? `0 12px 40px ${p.color}44`
                      : "0 4px 20px rgba(0,0,0,0.08)",
                    animation: `fadeSlideUp 0.5s ease ${idx * 0.1}s both`,
                  }}
                  onClick={() => handleSelectPkg(p.id)}
                >
                  {selectedPkg === p.id && (
                    <div style={{
                      position: "absolute", top: "16px", right: "16px",
                      background: p.color, color: "white", borderRadius: "20px",
                      padding: "4px 12px", fontSize: "12px", fontWeight: 800,
                    }}>✓ SELECTED</div>
                  )}
                  <div style={{ fontSize: "42px", marginBottom: "12px" }}>{p.emoji}</div>
                  <h3 style={{ fontFamily: "'Fredoka One', cursive", fontSize: "22px", color: "#333", marginBottom: "6px" }}>
                    {p.name}
                  </h3>

                  {p.priceOnRequest ? (
                    <div style={{ fontSize: "18px", fontWeight: 900, color: p.color, marginBottom: "12px" }}>
                      Price on Request ✨
                    </div>
                  ) : (
                    <div style={{ display: "flex", gap: "10px", marginBottom: "14px", flexWrap: "wrap" }}>
                      <span style={{ background: p.bgColor, color: p.color, borderRadius: "12px", padding: "4px 12px", fontWeight: 800, fontSize: "15px" }}>
                        Weekday: {p.weekdayRate} AED
                      </span>
                      <span style={{ background: "#FFF8E8", color: "#F9A826", borderRadius: "12px", padding: "4px 12px", fontWeight: 800, fontSize: "15px" }}>
                        Weekend: {p.weekendRate} AED
                      </span>
                    </div>
                  )}

                  <div style={{ display: "flex", gap: "8px", marginBottom: "16px", flexWrap: "wrap" }}>
                    <span style={{ background: "#f5f5f5", borderRadius: "10px", padding: "4px 10px", fontSize: "12px", fontWeight: 700, color: "#666" }}>
                      🕐 Play: {p.playTime}
                    </span>
                    <span style={{ background: "#f5f5f5", borderRadius: "10px", padding: "4px 10px", fontSize: "12px", fontWeight: 700, color: "#666" }}>
                      🎪 Room: {p.roomTime}
                    </span>
                    <span style={{ background: "#f5f5f5", borderRadius: "10px", padding: "4px 10px", fontSize: "12px", fontWeight: 700, color: "#666" }}>
                      👨‍👩‍👧 Adults: {p.freeAdult}
                    </span>
                  </div>

                  {!p.priceOnRequest && (
                    <div style={{ marginBottom: "16px" }}>
                      <div style={{ fontSize: "13px", fontWeight: 700, color: "#888", marginBottom: "6px" }}>
                        Min: {isWeekend ? p.weekendMin : p.minGuests} children
                      </div>
                      {selectedPkg === p.id && (
                        <div style={{ display: "flex", alignItems: "center", gap: "12px", animation: "popIn 0.3s ease" }}>
                          <span style={{ fontSize: "13px", fontWeight: 700, color: "#666" }}>Kids:</span>
                          <button className="counter-btn" style={{ background: p.bgColor, color: p.color }}
                            onClick={(e) => { e.stopPropagation(); playSound("click"); setKidCount(c => Math.max(isWeekend ? p.weekendMin : p.minGuests, c - 1)); }}>
                            −
                          </button>
                          <span style={{ fontFamily: "'Fredoka One', cursive", fontSize: "24px", color: p.color, minWidth: "36px", textAlign: "center" }}>
                            {kidCount}
                          </span>
                          <button className="counter-btn" style={{ background: p.color, color: "white" }}
                            onClick={(e) => { e.stopPropagation(); playSound("click"); setKidCount(c => c + 1); }}>
                            +
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  <div style={{ marginTop: "4px" }}>
                    <div style={{
                      fontSize: "12px", fontWeight: 800, color: p.color,
                      marginBottom: "10px", textTransform: "uppercase", letterSpacing: "1px",
                      display: "flex", alignItems: "center", gap: "6px",
                    }}>
                      <span style={{ display: "inline-block", width: "20px", height: "2px", background: p.color, borderRadius: "2px" }} />
                      What's Included
                      <span style={{ display: "inline-block", width: "20px", height: "2px", background: p.color, borderRadius: "2px" }} />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
                      {p.includes.map(item => (
                        <div key={item} style={{
                          display: "flex", alignItems: "flex-start", gap: "8px",
                          background: p.bgColor,
                          borderRadius: "12px",
                          padding: "8px 12px",
                        }}>
                          <span style={{
                            fontSize: "14px", flexShrink: 0, marginTop: "1px",
                          }}>✅</span>
                          <span style={{ fontSize: "13px", fontWeight: 700, color: "#444", lineHeight: 1.4 }}>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "36px", gap: "16px", paddingRight: "240px" }}>
              <button className="nav-btn" style={{ background: "white", color: "#888", boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}
                onClick={() => goToStep(0)}>
                ← Back
              </button>
              <button className="nav-btn"
                style={{
                  background: selectedPkg ? "linear-gradient(135deg, #F9A826, #FF7BAC)" : "#ddd",
                  color: selectedPkg ? "white" : "#aaa",
                  cursor: selectedPkg ? "pointer" : "not-allowed",
                  boxShadow: selectedPkg ? "0 8px 24px rgba(249,168,38,0.4)" : "none",
                }}
                onClick={() => { if (selectedPkg) { playSound("start"); goToStep(2); } }}>
                Add-ons & Extras 🎀 →
              </button>
            </div>
          </div>
        )}

        {/* ===== STEP 2: ADD-ONS ===== */}
        {step === 2 && (
          <div style={{ maxWidth: "800px", margin: "0 auto", padding: "40px 20px" }}>
            <div style={{ textAlign: "center", marginBottom: "36px", animation: "fadeSlideUp 0.5s ease" }}>
              <div style={{ fontSize: "48px", marginBottom: "8px" }}>✨</div>
              <h2 style={{ fontFamily: "'Fredoka One', cursive", fontSize: "clamp(28px, 5vw, 44px)", color: "#333", marginBottom: "8px" }}>
                Sprinkle Some Magic!
              </h2>
              <p style={{ color: "#888", fontWeight: 600, fontSize: "16px" }}>
                Add extra sparkle to {pkg?.name} 🌟
              </p>
            </div>

            {ADDONS.map((cat, ci) => (
              <div key={cat.category} style={{ marginBottom: "28px", animation: `fadeSlideUp 0.5s ease ${ci * 0.08}s both` }}>
                <div style={{
                  fontFamily: "'Fredoka One', cursive",
                  fontSize: "18px",
                  color: cat.color,
                  marginBottom: "12px",
                  paddingLeft: "8px",
                  borderLeft: `4px solid ${cat.color}`,
                }}>
                  {cat.category}
                </div>
                {cat.items.map(item => (
                  <div
                    key={item.id}
                    className={`addon-item ${selectedAddons.includes(item.id) ? "selected" : ""}`}
                    style={{
                      borderColor: selectedAddons.includes(item.id) ? cat.color : "#eee",
                      background: selectedAddons.includes(item.id) ? `linear-gradient(135deg, white, ${cat.color}18)` : "white",
                      boxShadow: selectedAddons.includes(item.id) ? `0 4px 20px ${cat.color}33` : "0 2px 8px rgba(0,0,0,0.05)",
                    }}
                    onClick={() => item.price ? toggleAddon(item.id) : null}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <div style={{
                        width: "24px", height: "24px", borderRadius: "8px",
                        border: `2.5px solid ${selectedAddons.includes(item.id) ? cat.color : "#ddd"}`,
                        background: selectedAddons.includes(item.id) ? cat.color : "transparent",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: "13px", color: "white", fontWeight: 900,
                        transition: "all 0.15s", flexShrink: 0,
                      }}>
                        {selectedAddons.includes(item.id) ? "✓" : ""}
                      </div>
                      <span style={{ fontWeight: 600, color: "#444", fontSize: "14px" }}>{item.name}</span>
                    </div>
                    {item.price ? (
                      <span style={{
                        fontFamily: "'Fredoka One', cursive",
                        fontSize: "16px",
                        color: selectedAddons.includes(item.id) ? cat.color : "#aaa",
                        whiteSpace: "nowrap",
                      }}>
                        {item.price.toLocaleString()} AED
                      </span>
                    ) : (
                      <span style={{ fontSize: "12px", color: "#ccc", fontStyle: "italic" }}>On request</span>
                    )}
                  </div>
                ))}
              </div>
            ))}

            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "36px", gap: "16px", paddingRight: "240px" }}>
              <button className="nav-btn" style={{ background: "white", color: "#888", boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}
                onClick={() => goToStep(1)}>
                ← Back
              </button>
              <button className="nav-btn"
                style={{
                  background: "linear-gradient(135deg, #5CC8A8, #7EC8E3)",
                  color: "white",
                  boxShadow: "0 8px 24px rgba(92,200,168,0.4)",
                }}
                onClick={() => {
                  playSound("start");
                  triggerConfetti();
                  setTimeout(triggerConfetti, 600);
                }}>
                🎉 All Done!
              </button>
            </div>

            {/* Summary Card */}
            <div style={{
              marginTop: "40px",
              background: "white",
              borderRadius: "28px",
              padding: "28px",
              boxShadow: "0 8px 40px rgba(0,0,0,0.1)",
              border: "3px solid #F9A826",
              marginRight: "240px",
            }}>
              <h3 style={{ fontFamily: "'Fredoka One', cursive", fontSize: "22px", color: "#333", marginBottom: "16px" }}>
                🎊 Your Party Summary
              </h3>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "16px" }}>
                <span style={{ background: "#FFF8E8", color: "#F9A826", borderRadius: "12px", padding: "6px 14px", fontWeight: 800 }}>
                  📦 {pkg?.name}
                </span>
                <span style={{ background: "#E8F7FC", color: "#7EC8E3", borderRadius: "12px", padding: "6px 14px", fontWeight: 800 }}>
                  👧 {kidCount} children
                </span>
                <span style={{ background: "#f5f5f5", color: "#888", borderRadius: "12px", padding: "6px 14px", fontWeight: 700 }}>
                  {isWeekend ? "🎊 Weekend" : "☀️ Weekday"}
                </span>
              </div>
              {selectedAddons.length > 0 && (
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 700, color: "#888", marginBottom: "8px" }}>Selected Add-ons:</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                    {selectedAddons.map(id => {
                      for (const cat of ADDONS) {
                        const item = cat.items.find(i => i.id === id);
                        if (item) return (
                          <span key={id} style={{ background: "#F5EEFF", color: "#B57BFF", borderRadius: "10px", padding: "4px 10px", fontSize: "12px", fontWeight: 700 }}>
                            ✨ {item.name}
                          </span>
                        );
                      }
                      return null;
                    })}
                  </div>
                </div>
              )}
              <div style={{ marginTop: "20px", padding: "16px", background: "linear-gradient(135deg, #F9A826, #FF7BAC)", borderRadius: "16px", textAlign: "center" }}>
                {pkg?.priceOnRequest ? (
                  <div style={{ color: "white", fontWeight: 900, fontSize: "18px" }}>Contact us for pricing ✨</div>
                ) : (
                  <>
                    <div style={{ color: "rgba(255,255,255,0.8)", fontSize: "13px", fontWeight: 700 }}>ESTIMATED TOTAL</div>
                    <div style={{ color: "white", fontFamily: "'Fredoka One', cursive", fontSize: "36px" }}>
                      {(
                        (pkg?.weekdayRate ? (isWeekend ? pkg.weekendRate : pkg.weekdayRate) * kidCount : 0) +
                        selectedAddons.reduce((sum, id) => {
                          for (const cat of ADDONS) {
                            const item = cat.items.find(i => i.id === id);
                            if (item && item.price) return sum + item.price;
                          }
                          return sum;
                        }, 0)
                      ).toLocaleString()} AED
                    </div>
                    <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "12px" }}>Contact us to confirm your booking! 🎈</div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
