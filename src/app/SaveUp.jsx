import { useState, useEffect, useRef } from "react";

const MOCK_TRANSACTIONS = [
  { id: 1, name: "Swiggy", amount: 340, category: "Food & Dining", date: "Today, 1:30 PM", icon: "🍔", type: "debit" },
  { id: 2, name: "Cold Drink - Banta", amount: 20, category: "Drinks", date: "Today, 12:00 PM", icon: "🥤", type: "debit" },
  { id: 3, name: "Salary", amount: 32000, category: "Income", date: "Mar 10", icon: "💰", type: "credit" },
  { id: 4, name: "Rapido", amount: 65, category: "Transport", date: "Mar 9", icon: "🛵", type: "debit" },
  { id: 5, name: "Myntra", amount: 899, category: "Shopping", date: "Mar 9", icon: "👗", type: "debit" },
  { id: 6, name: "Cold Drink", amount: 40, category: "Drinks", date: "Mar 8", icon: "🥤", type: "debit" },
  { id: 7, name: "Zomato", amount: 280, category: "Food & Dining", date: "Mar 7", icon: "🍕", type: "debit" },
  { id: 8, name: "Ola", amount: 120, category: "Transport", date: "Mar 6", icon: "🚕", type: "debit" },
  { id: 9, name: "Netflix", amount: 199, category: "Entertainment", date: "Mar 5", icon: "📺", type: "debit" },
  { id: 10, name: "Pharmacy", amount: 85, category: "Health", date: "Mar 4", icon: "💊", type: "debit" },
];

const CATEGORY_COLORS = {
  "Food & Dining": "#f97316",
  "Drinks": "#06b6d4",
  "Transport": "#8b5cf6",
  "Shopping": "#ec4899",
  "Entertainment": "#f59e0b",
  "Health": "#10b981",
  "Income": "#22c55e",
  "Other": "#6b7280",
};

const QUICK_GOALS = [
  { emoji: "💄", name: "Rhode Lip Balm", price: 1450 },
  { emoji: "👟", name: "New Sneakers", price: 3500 },
  { emoji: "📱", name: "Phone Case", price: 800 },
  { emoji: "✈️", name: "Trip Fund", price: 15000 },
  { emoji: "💅", name: "Spa Day", price: 2000 },
  { emoji: "🎧", name: "Earphones", price: 2500 },
];

function Grain() {
  return (
    <svg style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 999, opacity: 0.025 }}>
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain)" />
    </svg>
  );
}

function AnimatedNumber({ value }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    let start = 0;
    const end = value;
    const step = end / (1200 / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setDisplay(end); clearInterval(timer); }
      else setDisplay(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [value]);
  return <span>{display.toLocaleString("en-IN")}</span>;
}

const inputStyle = {
  width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 12, padding: "14px 16px", color: "#fff", fontSize: 15,
  outline: "none", fontFamily: "inherit", boxSizing: "border-box",
};

function LandingPage({ onEnter }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div style={{ minHeight: "100vh", background: "#06060a", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 24px", textAlign: "center", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "20%", left: "50%", transform: "translateX(-50%)", width: 600, height: 600, background: "radial-gradient(circle, rgba(251,146,60,0.12) 0%, transparent 65%)", pointerEvents: "none" }} />
      <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(251,146,60,0.1)", border: "1px solid rgba(251,146,60,0.25)", borderRadius: 99, padding: "6px 16px", marginBottom: 32, fontSize: 12, color: "#fb923c", fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase" }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#fb923c", display: "inline-block", animation: "pulse 2s infinite" }} />
        7-Day Free Trial · No Card Needed
      </div>
      <h1 style={{ fontSize: "clamp(48px, 10vw, 88px)", fontWeight: 900, lineHeight: 1, marginBottom: 16, letterSpacing: -3, background: "linear-gradient(135deg, #fff8f0 0%, #fb923c 50%, #f97316 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>SaveUp</h1>
      <p style={{ fontSize: "clamp(16px, 3vw, 22px)", color: "rgba(255,255,255,0.45)", maxWidth: 480, lineHeight: 1.65, marginBottom: 12, fontWeight: 300 }}>Stop wondering where your money went.</p>
      <p style={{ fontSize: "clamp(16px, 3vw, 22px)", color: "rgba(255,255,255,0.7)", maxWidth: 480, lineHeight: 1.65, marginBottom: 48, fontWeight: 400 }}>
        Track spends, set a goal — a lip balm, sneakers, anything — and we will tell you <em style={{ color: "#fb923c" }}>exactly</em> what to cut.
      </p>
      <button onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onClick={onEnter} style={{ padding: "18px 48px", borderRadius: 16, border: "none", cursor: "pointer", background: hovered ? "linear-gradient(135deg, #fb923c, #f97316)" : "linear-gradient(135deg, #f97316, #ea580c)", color: "#fff", fontSize: 17, fontWeight: 800, boxShadow: hovered ? "0 20px 60px rgba(249,115,22,0.5)" : "0 8px 32px rgba(249,115,22,0.3)", transform: hovered ? "translateY(-2px)" : "translateY(0)", transition: "all 0.2s", fontFamily: "inherit" }}>
        Start Saving for Free →
      </button>
      <p style={{ marginTop: 16, fontSize: 13, color: "rgba(255,255,255,0.25)" }}>Then just ₹199/month. Cancel anytime.</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center", marginTop: 64, maxWidth: 520 }}>
        {["📄 PDF Bank Import", "✍️ Manual Entry", "🎯 Goal Tracking", "💡 Smart Cut Tips", "📊 Spend Analysis", "🔒 Bank-Level Security"].map(f => (
          <div key={f} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 99, padding: "8px 16px", fontSize: 13, color: "rgba(255,255,255,0.5)" }}>{f}</div>
        ))}
      </div>
    </div>
  );
}

function OnboardingPage({ onComplete }) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [income, setIncome] = useState("");
  const [goalName, setGoalName] = useState("");
  const [goalPrice, setGoalPrice] = useState("");
  const [selectedQuick, setSelectedQuick] = useState(null);

  const canNext = () => {
    if (step === 0) return name.trim().length > 0;
    if (step === 1) return income.trim().length > 0;
    if (step === 2) return goalName.trim().length > 0 && goalPrice.trim().length > 0;
    return true;
  };

  const handleNext = () => {
    if (step < 2) setStep(step + 1);
    else onComplete({ name, income: parseInt(income), goalName, goalPrice: parseInt(goalPrice) });
  };

  return (
    <div style={{ minHeight: "100vh", background: "#06060a", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 24px" }}>
      <div style={{ width: "100%", maxWidth: 440 }}>
        <div style={{ display: "flex", gap: 8, marginBottom: 40, justifyContent: "center" }}>
          {[0,1,2].map(i => (
            <div key={i} style={{ height: 4, borderRadius: 99, width: i === step ? 40 : 20, background: i <= step ? "#f97316" : "rgba(255,255,255,0.1)", transition: "all 0.3s" }} />
          ))}
        </div>
        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 24, padding: "40px 36px" }}>
          {step === 0 && (
            <div>
              <div style={{ fontSize: 40, marginBottom: 16 }}>👋</div>
              <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8, color: "#fff" }}>What is your name?</h2>
              <p style={{ color: "rgba(255,255,255,0.4)", marginBottom: 28, fontSize: 15 }}>We will personalise your dashboard.</p>
              <input placeholder="Priya, Rahul, Ananya..." value={name} onChange={e => setName(e.target.value)} style={inputStyle} autoFocus />
            </div>
          )}
          {step === 1 && (
            <div>
              <div style={{ fontSize: 40, marginBottom: 16 }}>💰</div>
              <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8, color: "#fff" }}>Monthly income?</h2>
              <p style={{ color: "rgba(255,255,255,0.4)", marginBottom: 28, fontSize: 15 }}>Helps us give smarter saving advice.</p>
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.4)", fontSize: 16 }}>₹</span>
                <input placeholder="32,000" value={income} onChange={e => setIncome(e.target.value.replace(/\D/g, ""))} style={{ ...inputStyle, paddingLeft: 36 }} autoFocus />
              </div>
            </div>
          )}
          {step === 2 && (
            <div>
              <div style={{ fontSize: 40, marginBottom: 16 }}>🎯</div>
              <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8, color: "#fff" }}>What are you saving for?</h2>
              <p style={{ color: "rgba(255,255,255,0.4)", marginBottom: 20, fontSize: 15 }}>Pick something you really want.</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
                {QUICK_GOALS.map(g => (
                  <button key={g.name} onClick={() => { setSelectedQuick(g.name); setGoalName(g.name); setGoalPrice(String(g.price)); }} style={{ background: selectedQuick === g.name ? "rgba(249,115,22,0.2)" : "rgba(255,255,255,0.05)", border: `1px solid ${selectedQuick === g.name ? "#f97316" : "rgba(255,255,255,0.1)"}`, borderRadius: 99, padding: "7px 14px", cursor: "pointer", color: selectedQuick === g.name ? "#fb923c" : "rgba(255,255,255,0.6)", fontSize: 13, fontFamily: "inherit" }}>{g.emoji} {g.name}</button>
                ))}
              </div>
              <input placeholder="Or type your own goal..." value={goalName} onChange={e => { setGoalName(e.target.value); setSelectedQuick(null); }} style={{ ...inputStyle, marginBottom: 10 }} />
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.4)" }}>₹</span>
                <input placeholder="Price of goal" value={goalPrice} onChange={e => setGoalPrice(e.target.value.replace(/\D/g, ""))} style={{ ...inputStyle, paddingLeft: 36 }} />
              </div>
            </div>
          )}
          <button onClick={handleNext} disabled={!canNext()} style={{ width: "100%", padding: 16, borderRadius: 14, border: "none", background: canNext() ? "linear-gradient(135deg, #f97316, #ea580c)" : "rgba(255,255,255,0.06)", color: canNext() ? "#fff" : "rgba(255,255,255,0.2)", fontSize: 16, fontWeight: 800, cursor: canNext() ? "pointer" : "not-allowed", marginTop: 28, fontFamily: "inherit" }}>
            {step === 2 ? "Let's Go! 🚀" : "Continue →"}
          </button>
        </div>
      </div>
    </div>
  );
}

function CutCard({ cut, goalName, goalPrice }) {
  const [expanded, setExpanded] = useState(false);
  const pct = Math.round((cut.save / goalPrice) * 100);
  return (
    <div onClick={() => setExpanded(!expanded)} style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${expanded ? "rgba(249,115,22,0.3)" : "rgba(255,255,255,0.07)"}`, borderRadius: 16, padding: "16px 18px", marginBottom: 10, cursor: "pointer" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ width: 44, height: 44, borderRadius: 13, background: "rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{cut.icon}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#fff", marginBottom: 3 }}>{cut.text}</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>Save ₹{cut.save}/month → {pct}% of goal</div>
        </div>
        <div style={{ fontSize: 10, fontWeight: 700, padding: "3px 10px", borderRadius: 99, background: cut.easy ? "rgba(34,197,94,0.15)" : "rgba(255,255,255,0.06)", color: cut.easy ? "#4ade80" : "rgba(255,255,255,0.3)", border: `1px solid ${cut.easy ? "rgba(34,197,94,0.3)" : "rgba(255,255,255,0.08)"}` }}>{cut.easy ? "Easy" : "Harder"}</div>
      </div>
      {expanded && (
        <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginBottom: 10 }}>{cut.detail}</p>
          <div style={{ background: "rgba(249,115,22,0.08)", border: "1px solid rgba(249,115,22,0.2)", borderRadius: 10, padding: "10px 14px", fontSize: 13, color: "#fb923c" }}>
            Do this every month → reach {goalName} faster!
          </div>
        </div>
      )}
    </div>
  );
}

function PDFUpload({ onUpload }) {
  const [status, setStatus] = useState("idle");
  const fileRef = useRef();
  const handleFile = (file) => {
    if (!file) return;
    setStatus("parsing");
    setTimeout(() => {
      onUpload([
        { id: Date.now(), name: "Bank Import - Debit", amount: 1200, category: "Shopping", date: "Imported", icon: "🏦", type: "debit" },
        { id: Date.now() + 1, name: "Bank Import - Credit", amount: 5000, category: "Income", date: "Imported", icon: "💳", type: "credit" },
      ]);
      setStatus("done");
    }, 2000);
  };
  return (
    <div onClick={() => fileRef.current?.click()} style={{ border: `2px dashed ${status === "done" ? "#22c55e" : "rgba(255,255,255,0.1)"}`, borderRadius: 16, padding: 24, textAlign: "center", cursor: "pointer", marginBottom: 20, background: status === "done" ? "rgba(34,197,94,0.05)" : "rgba(255,255,255,0.02)" }}>
      <input ref={fileRef} type="file" accept=".pdf" style={{ display: "none" }} onChange={e => handleFile(e.target.files[0])} />
      {status === "idle" && <><div style={{ fontSize: 28, marginBottom: 8 }}>📄</div><div style={{ fontWeight: 700, color: "#fff", marginBottom: 4 }}>Upload Bank Statement PDF</div><div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>Click to upload · Supports Canara, SBI, HDFC, ICICI</div></>}
      {status === "parsing" && <><div style={{ fontSize: 28, marginBottom: 8 }}>⏳</div><div style={{ fontWeight: 700, color: "#fb923c" }}>Reading your statement...</div></>}
      {status === "done" && <><div style={{ fontSize: 28, marginBottom: 8 }}>✅</div><div style={{ fontWeight: 700, color: "#4ade80" }}>Transactions imported!</div></>}
    </div>
  );
}

function AddTransaction({ onAdd }) {
  const [form, setForm] = useState({ name: "", amount: "", category: "Food & Dining", type: "debit" });
  const categories = Object.keys(CATEGORY_COLORS).filter(c => c !== "Income");
  const icons = { "Food & Dining": "🍔", "Drinks": "🥤", "Transport": "🛵", "Shopping": "👗", "Entertainment": "📺", "Health": "💊", "Other": "💳" };
  const handleAdd = () => {
    if (!form.name || !form.amount) return;
    onAdd({ id: Date.now(), name: form.name, amount: parseInt(form.amount), category: form.category, date: "Just now", icon: icons[form.category] || "💳", type: form.type });
  };
  return (
    <div>
      <div style={{ fontSize: 11, color: "#f97316", letterSpacing: 2, textTransform: "uppercase", fontWeight: 700, marginBottom: 20 }}>Add Transaction</div>
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {["debit", "credit"].map(t => (
          <button key={t} onClick={() => setForm({ ...form, type: t })} style={{ flex: 1, padding: 10, borderRadius: 12, border: `1px solid ${form.type === t ? (t === "debit" ? "rgba(248,113,113,0.3)" : "rgba(74,222,128,0.3)") : "rgba(255,255,255,0.08)"}`, cursor: "pointer", background: form.type === t ? (t === "debit" ? "rgba(248,113,113,0.2)" : "rgba(74,222,128,0.2)") : "rgba(255,255,255,0.05)", color: form.type === t ? (t === "debit" ? "#f87171" : "#4ade80") : "rgba(255,255,255,0.4)", fontWeight: 700, fontSize: 14, fontFamily: "inherit" }}>
            {t === "debit" ? "💸 Expense" : "💰 Income"}
          </button>
        ))}
      </div>
      <input placeholder="What was this for?" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ ...inputStyle, marginBottom: 10 }} />
      <div style={{ position: "relative", marginBottom: 10 }}>
        <span style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.4)" }}>₹</span>
        <input placeholder="Amount" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value.replace(/\D/g, "") })} style={{ ...inputStyle, paddingLeft: 36 }} />
      </div>
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 10 }}>Category</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setForm({ ...form, category: cat })} style={{ background: form.category === cat ? `${CATEGORY_COLORS[cat]}22` : "rgba(255,255,255,0.05)", border: `1px solid ${form.category === cat ? CATEGORY_COLORS[cat] + "55" : "rgba(255,255,255,0.08)"}`, borderRadius: 99, padding: "6px 14px", cursor: "pointer", color: form.category === cat ? CATEGORY_COLORS[cat] : "rgba(255,255,255,0.5)", fontSize: 12, fontWeight: 600, fontFamily: "inherit" }}>{icons[cat]} {cat}</button>
          ))}
        </div>
      </div>
      <button onClick={handleAdd} disabled={!form.name || !form.amount} style={{ width: "100%", padding: 16, borderRadius: 14, border: "none", background: form.name && form.amount ? "linear-gradient(135deg, #f97316, #ea580c)" : "rgba(255,255,255,0.06)", color: form.name && form.amount ? "#fff" : "rgba(255,255,255,0.2)", fontSize: 16, fontWeight: 800, cursor: form.name && form.amount ? "pointer" : "not-allowed", fontFamily: "inherit" }}>
        Add Transaction ✓
      </button>
    </div>
  );
}

function Dashboard({ user, transactions, setTransactions }) {
  const [activeTab, setActiveTab] = useState("overview");
  const totalSpent = transactions.filter(t => t.type === "debit").reduce((s, t) => s + t.amount, 0);
  const saved = Math.max(0, user.income - totalSpent);
  const progress = Math.min(100, Math.round((saved / user.goalPrice) * 100));
  const daysToGoal = saved > 0 ? Math.ceil((user.goalPrice - saved) / (saved / 30)) : 99;
  const byCategory = {};
  transactions.filter(t => t.type === "debit").forEach(t => { byCategory[t.category] = (byCategory[t.category] || 0) + t.amount; });
  const topCategories = Object.entries(byCategory).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const smartCuts = [
    { icon: "🥤", text: "Skip cold drinks for a month", save: 200, easy: true, detail: "You have spent ₹60 on cold drinks this week alone." },
    { icon: "🍔", text: "Cook 3 days/week instead of ordering", save: 640, easy: false, detail: "₹900 spent on food delivery this month." },
    { icon: "🛵", text: "Walk short distances under 1km", save: 280, easy: true, detail: "8 rides under 1km detected this month." },
  ];
  const tabs = [{ id: "overview", label: "Overview", emoji: "📊" }, { id: "transactions", label: "History", emoji: "📋" }, { id: "cuts", label: "Save Tips", emoji: "💡" }, { id: "add", label: "Add", emoji: "➕" }];

  return (
    <div style={{ minHeight: "100vh", background: "#06060a", paddingBottom: 100 }}>
      <div style={{ position: "fixed", top: 0, right: "-10%", width: 500, height: 500, background: "radial-gradient(circle, rgba(249,115,22,0.07) 0%, transparent 65%)", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ padding: "28px 24px 0", position: "sticky", top: 0, zIndex: 10, background: "linear-gradient(180deg, #06060a 70%, transparent)", maxWidth: 800, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div>
            <div style={{ fontSize: 11, color: "#f97316", letterSpacing: 3, textTransform: "uppercase", fontWeight: 700, marginBottom: 4 }}>SaveUp</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: "#fff" }}>Hey, {user.name} 👋</div>
          </div>
          <div style={{ background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.25)", borderRadius: 10, padding: "6px 14px", fontSize: 11, color: "#fb923c", fontWeight: 700 }}>Trial: 5 days left</div>
        </div>
        <div style={{ display: "flex", gap: 6, background: "rgba(255,255,255,0.03)", borderRadius: 14, padding: 4 }}>
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{ flex: 1, padding: "9px 4px", borderRadius: 10, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 600, background: activeTab === tab.id ? "#f97316" : "transparent", color: activeTab === tab.id ? "#fff" : "rgba(255,255,255,0.4)", transition: "all 0.2s", fontFamily: "inherit" }}>
              <span style={{ display: "block" }}>{tab.emoji}</span>
              <span style={{ display: "block", marginTop: 2, fontSize: 10 }}>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: "20px 24px", maxWidth: 800, margin: "0 auto", position: "relative", zIndex: 1 }}>
        {activeTab === "overview" && (
          <div>
            <div style={{ background: "linear-gradient(135deg, rgba(249,115,22,0.12), rgba(234,88,12,0.06))", border: "1px solid rgba(249,115,22,0.2)", borderRadius: 24, padding: 24, marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                <div>
                  <div style={{ fontSize: 11, color: "rgba(251,146,60,0.7)", letterSpacing: 2, textTransform: "uppercase", marginBottom: 6 }}>Your Goal</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: "#fff", marginBottom: 4 }}>{user.goalName}</div>
                  <div style={{ fontSize: 14, color: "rgba(255,255,255,0.4)" }}>₹{user.goalPrice.toLocaleString("en-IN")} target</div>
                </div>
                <div style={{ width: 56, height: 56, borderRadius: 16, background: "linear-gradient(135deg, #f97316, #fb923c)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26 }}>🎯</div>
              </div>
              <div style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <span style={{ fontSize: 13, color: "rgba(255,255,255,0.5)" }}>Progress to goal</span>
                  <span style={{ fontSize: 15, fontWeight: 800, color: "#fb923c" }}>{progress}% there!</span>
                </div>
                <div style={{ height: 12, background: "rgba(255,255,255,0.08)", borderRadius: 99, overflow: "hidden" }}>
                  <div style={{ width: `${progress}%`, height: "100%", borderRadius: 99, background: "linear-gradient(90deg, #ea580c, #fb923c, #fbbf24)", transition: "width 1.5s cubic-bezier(0.4, 0, 0.2, 1)" }} />
                </div>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.35)" }}>₹{saved.toLocaleString("en-IN")} saved</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.35)" }}>~{daysToGoal} days to go</div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
              {[{ label: "Income", value: user.income, color: "#22c55e", icon: "💰" }, { label: "Spent", value: totalSpent, color: "#f97316", icon: "💸" }].map(stat => (
                <div key={stat.label} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 18, padding: "18px 20px" }}>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 8 }}>{stat.icon} {stat.label}</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: stat.color }}>₹<AnimatedNumber value={stat.value} /></div>
                </div>
              ))}
            </div>

            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, padding: 20, marginBottom: 16 }}>
              <div style={{ fontSize: 12, color: "#f97316", letterSpacing: 2, textTransform: "uppercase", fontWeight: 700, marginBottom: 16 }}>Spending Breakdown</div>
              {topCategories.map(([cat, amt]) => (
                <div key={cat} style={{ marginBottom: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                    <span style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", fontWeight: 500 }}>{cat}</span>
                    <span style={{ fontSize: 13, color: "#fff", fontWeight: 700 }}>₹{amt}</span>
                  </div>
                  <div style={{ height: 6, background: "rgba(255,255,255,0.06)", borderRadius: 99 }}>
                    <div style={{ width: `${Math.round((amt / totalSpent) * 100)}%`, height: "100%", borderRadius: 99, background: CATEGORY_COLORS[cat] || "#6b7280" }} />
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.2)", borderRadius: 16, padding: "14px 18px", display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ fontSize: 28 }}>💡</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#4ade80", marginBottom: 2 }}>Quick Win</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.55)" }}>Cut cold drinks this month → save ₹200 → closer to {user.goalName}!</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "transactions" && (
          <div>
            <div style={{ fontSize: 11, color: "#f97316", letterSpacing: 2, textTransform: "uppercase", fontWeight: 700, marginBottom: 16 }}>All Transactions</div>
            <PDFUpload onUpload={(txns) => setTransactions(prev => [...txns, ...prev])} />
            {transactions.map((t, i) => (
              <div key={t.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                <div style={{ width: 44, height: 44, borderRadius: 13, background: "rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{t.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#fff", marginBottom: 2 }}>{t.name}</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)" }}>
                    <span style={{ display: "inline-block", padding: "2px 8px", borderRadius: 99, background: `${CATEGORY_COLORS[t.category] || "#6b7280"}22`, color: CATEGORY_COLORS[t.category] || "#6b7280", marginRight: 6, fontSize: 10, fontWeight: 600 }}>{t.category}</span>
                    {t.date}
                  </div>
                </div>
                <div style={{ fontSize: 15, fontWeight: 800, color: t.type === "credit" ? "#4ade80" : "#f87171" }}>{t.type === "credit" ? "+" : "-"}₹{t.amount}</div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "cuts" && (
          <div>
            <div style={{ fontSize: 11, color: "#f97316", letterSpacing: 2, textTransform: "uppercase", fontWeight: 700, marginBottom: 8 }}>Smart Cut Suggestions</div>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", marginBottom: 20 }}>Follow all tips → save <span style={{ color: "#4ade80", fontWeight: 700 }}>₹1,120/month</span> extra!</p>
            {smartCuts.map((c, i) => <CutCard key={i} cut={c} goalName={user.goalName} goalPrice={user.goalPrice} />)}
            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: 20, marginTop: 8 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", marginBottom: 16 }}>📅 Your savings roadmap</div>
              {[{ label: "Without any cuts", days: daysToGoal, color: "#6b7280" }, { label: "With easy cuts only", days: Math.max(1, daysToGoal - 15), color: "#f97316" }, { label: "With all tips", days: Math.max(1, daysToGoal - 28), color: "#22c55e" }].map(row => (
                <div key={row.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <span style={{ fontSize: 13, color: "rgba(255,255,255,0.5)" }}>{row.label}</span>
                  <span style={{ fontSize: 14, fontWeight: 700, color: row.color }}>{row.days} days</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "add" && <AddTransaction onAdd={(t) => { setTransactions(prev => [t, ...prev]); setActiveTab("transactions"); }} />}
      </div>

      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 20, background: "rgba(6,6,10,0.9)", backdropFilter: "blur(20px)", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "10px 24px 20px", textAlign: "center" }}>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.2)" }}>SaveUp · 🔒 Your data is encrypted · Trial ends in 5 days</div>
        <button style={{ marginTop: 8, padding: "8px 24px", borderRadius: 99, border: "1px solid rgba(249,115,22,0.4)", background: "rgba(249,115,22,0.1)", color: "#fb923c", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>Upgrade for ₹199/mo →</button>
      </div>
    </div>
  );
}

function SubscriptionModal({ onClose }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 100, display: "flex", alignItems: "flex-end", justifyContent: "center" }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#111118", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "24px 24px 0 0", padding: "32px 28px 48px", width: "100%", maxWidth: 480 }}>
        <div style={{ width: 40, height: 4, background: "rgba(255,255,255,0.2)", borderRadius: 99, margin: "0 auto 28px" }} />
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🎯</div>
          <h2 style={{ fontSize: 26, fontWeight: 900, color: "#fff", marginBottom: 8 }}>Your trial ends in 5 days</h2>
          <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 15 }}>Keep tracking, keep saving. Do not lose your progress.</p>
        </div>
        <div style={{ background: "linear-gradient(135deg, rgba(249,115,22,0.15), rgba(234,88,12,0.05))", border: "1px solid rgba(249,115,22,0.25)", borderRadius: 18, padding: 20, marginBottom: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontWeight: 800, fontSize: 20, color: "#fff" }}>SaveUp Pro</div>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 13 }}>Everything, unlimited</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 28, fontWeight: 900, color: "#fb923c" }}>₹199</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>/month</div>
            </div>
          </div>
        </div>
        <button style={{ width: "100%", padding: 18, borderRadius: 16, border: "none", background: "linear-gradient(135deg, #f97316, #ea580c)", color: "#fff", fontSize: 17, fontWeight: 800, cursor: "pointer", fontFamily: "inherit", boxShadow: "0 12px 40px rgba(249,115,22,0.35)" }}>
          Subscribe · ₹199/month →
        </button>
        <p style={{ textAlign: "center", marginTop: 12, fontSize: 12, color: "rgba(255,255,255,0.25)" }}>Secure payment via Razorpay · Cancel anytime</p>
      </div>
    </div>
  );
}

export default function SaveUp() {
  const [page, setPage] = useState("landing");
  const [user, setUser] = useState(null);
  const [transactions, setTransactions] = useState(MOCK_TRANSACTIONS);
  const [showSub, setShowSub] = useState(false);

  const handleOnboardComplete = (data) => {
    setUser(data);
    setPage("dashboard");
    setTimeout(() => setShowSub(true), 8000);
  };

  return (
    <div style={{ fontFamily: "'Sora', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800;900&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: #06060a; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
        input::placeholder { color: rgba(255,255,255,0.25); }
        input:focus { border-color: rgba(249,115,22,0.5) !important; }
        ::-webkit-scrollbar { width: 0; }
      `}</style>
      <Grain />
      {page === "landing" && <LandingPage onEnter={() => setPage("onboarding")} />}
      {page === "onboarding" && <OnboardingPage onComplete={handleOnboardComplete} />}
      {page === "dashboard" && user && <Dashboard user={user} transactions={transactions} setTransactions={setTransactions} />}
      {showSub && <SubscriptionModal onClose={() => setShowSub(false)} />}
    </div>
  );
}
