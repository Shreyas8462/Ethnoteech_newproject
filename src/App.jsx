/* eslint-disable react-hooks/immutability */
/* eslint-disable no-unused-vars */
import { useState, useEffect, useRef } from "react";

// ─── DESIGN TOKENS ─────────────────────────────────────────────────────────────
const T = {
  navy:    "#0A1628",
  navyMid: "#112240",
  navyLt:  "#1B3A6B",
  saffron: "#E8820C",
  saffronLt:"#F4A435",
  gold:    "#F5C842",
  emerald: "#0D7A5F",
  emeraldLt:"#10A37F",
  crimson: "#C0392B",
  sky:     "#1A8FE3",
  skyLt:   "#4DAEF5",
  pearl:   "#F7F4EE",
  chalk:   "#FDFCFA",
  slate:   "#64748B",
  slateXl: "#94A3B8",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --navy: ${T.navy};
    --navy-mid: ${T.navyMid};
    --navy-lt: ${T.navyLt};
    --saffron: ${T.saffron};
    --saffron-lt: ${T.saffronLt};
    --gold: ${T.gold};
    --emerald: ${T.emerald};
    --emerald-lt: ${T.emeraldLt};
    --crimson: ${T.crimson};
    --sky: ${T.sky};
    --sky-lt: ${T.skyLt};
    --pearl: ${T.pearl};
    --chalk: ${T.chalk};
    --slate: ${T.slate};
  }

  body { font-family: 'DM Sans', sans-serif; background: var(--chalk); color: var(--navy); }

  /* ── SCROLLBAR ── */
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: var(--pearl); }
  ::-webkit-scrollbar-thumb { background: var(--navy-lt); border-radius: 99px; }

  /* ── ANIMATIONS ── */
  @keyframes fadeUp   { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
  @keyframes fadeIn   { from { opacity:0; } to { opacity:1; } }
  @keyframes pulse    { 0%,100%{transform:scale(1);} 50%{transform:scale(1.04);} }
  @keyframes shimmer  { 0%{background-position:-400px 0;} 100%{background-position:400px 0;} }
  @keyframes spin     { to { transform: rotate(360deg); } }
  @keyframes slideIn  { from{transform:translateX(-16px);opacity:0;} to{transform:translateX(0);opacity:1;} }
  @keyframes barFill  { from{width:0%;} to{width:var(--w);} }
  @keyframes countUp  { from{opacity:0;transform:translateY(8px);} to{opacity:1;transform:translateY(0);} }
  @keyframes dotPulse { 0%,100%{opacity:1;} 50%{opacity:.3;} }
  @keyframes gradShift{ 0%{background-position:0% 50%;} 50%{background-position:100% 50%;} 100%{background-position:0% 50%;} }

  .fadeUp   { animation: fadeUp   .5s ease both; }
  .fadeIn   { animation: fadeIn   .4s ease both; }
  .slideIn  { animation: slideIn  .4s ease both; }

  /* ── TYPOGRAPHY ── */
  .font-display { font-family: 'Syne', sans-serif; }
  .font-mono    { font-family: 'JetBrains Mono', monospace; }

  /* ── CARD BASE ── */
  .card {
    background: #fff;
    border-radius: 16px;
    border: 1px solid rgba(10,22,40,.08);
    box-shadow: 0 2px 12px rgba(10,22,40,.06);
    transition: transform .2s, box-shadow .2s;
  }
  .card:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(10,22,40,.1); }

  /* ── BADGE ── */
  .badge {
    display: inline-flex; align-items: center; gap: 4px;
    padding: 3px 10px; border-radius: 99px;
    font-size: 11px; font-weight: 600; letter-spacing: .4px;
    text-transform: uppercase;
  }

  /* ── BUTTONS ── */
  .btn {
    display: inline-flex; align-items: center; gap: 8px; cursor: pointer;
    border: none; outline: none; font-family: 'DM Sans', sans-serif;
    font-weight: 600; border-radius: 10px; transition: all .18s;
  }
  .btn-primary {
    background: var(--saffron); color: #fff;
    padding: 10px 22px; font-size: 14px;
    box-shadow: 0 4px 14px rgba(232,130,12,.35);
  }
  .btn-primary:hover { background: var(--saffron-lt); transform:translateY(-1px); box-shadow:0 6px 20px rgba(232,130,12,.45); }
  .btn-ghost {
    background: transparent; color: var(--navy);
    padding: 10px 18px; font-size: 14px;
    border: 1.5px solid rgba(10,22,40,.15);
  }
  .btn-ghost:hover { border-color: var(--saffron); color: var(--saffron); background: rgba(232,130,12,.05); }
  .btn-emerald {
    background: var(--emerald); color: #fff;
    padding: 10px 22px; font-size: 14px;
    box-shadow: 0 4px 14px rgba(13,122,95,.25);
  }
  .btn-emerald:hover { background: var(--emerald-lt); transform:translateY(-1px); }
  .btn-sm { padding: 7px 14px; font-size: 12px; border-radius: 8px; }

  /* ── PROGRESS ── */
  .progress-track { background: rgba(10,22,40,.08); border-radius: 99px; overflow:hidden; height:8px; }
  .progress-fill  { height:100%; border-radius:99px; transition:width .8s cubic-bezier(.4,0,.2,1); }

  /* ── INPUT ── */
  .input {
    width:100%; padding:10px 14px; border-radius:10px;
    border:1.5px solid rgba(10,22,40,.12);
    font-family:'DM Sans',sans-serif; font-size:14px; color:var(--navy);
    background:#fff; outline:none; transition:border-color .15s, box-shadow .15s;
  }
  .input:focus { border-color:var(--sky); box-shadow:0 0 0 3px rgba(26,143,227,.12); }
  .input::placeholder { color:var(--slate); }

  /* ── SELECT ── */
  .select {
    appearance:none; background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%230A1628' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E") no-repeat right 12px center;
    padding:10px 36px 10px 14px;
    border-radius:10px; border:1.5px solid rgba(10,22,40,.12);
    font-family:'DM Sans',sans-serif; font-size:14px; color:var(--navy); cursor:pointer;
    outline:none; transition:border-color .15s;
  }
  .select:focus { border-color:var(--sky); }

  /* ── SIDEBAR LINK ── */
  .nav-link {
    display:flex; align-items:center; gap:12px;
    padding:10px 16px; border-radius:10px; cursor:pointer;
    font-size:14px; font-weight:500; color:rgba(247,244,238,.65);
    transition:all .15s; text-decoration:none; border:none; background:transparent;
  }
  .nav-link:hover  { color:#fff; background:rgba(255,255,255,.07); }
  .nav-link.active { color:#fff; background:rgba(232,130,12,.18); border-left:3px solid var(--saffron); padding-left:13px; }

  /* ── TABLE ── */
  .table { width:100%; border-collapse:collapse; }
  .table th { padding:11px 16px; text-align:left; font-size:11px; font-weight:700; letter-spacing:.6px; text-transform:uppercase; color:var(--slate); border-bottom:1.5px solid rgba(10,22,40,.08); }
  .table td { padding:13px 16px; font-size:13.5px; border-bottom:1px solid rgba(10,22,40,.05); }
  .table tr:last-child td { border-bottom:none; }
  .table tbody tr:hover { background:rgba(26,143,227,.03); }

  /* ── TOOLTIP ── */
  .tooltip-wrap { position:relative; }
  .tooltip-wrap .tt { display:none; position:absolute; bottom:calc(100%+6px); left:50%; transform:translateX(-50%); background:var(--navy); color:#fff; font-size:11px; padding:4px 8px; border-radius:6px; white-space:nowrap; pointer-events:none; }
  .tooltip-wrap:hover .tt { display:block; }

  /* ── NOTIF DOT ── */
  .notif-dot { width:8px; height:8px; background:var(--saffron); border-radius:50%; animation:dotPulse 2s ease infinite; }

  /* ── TAG CHIP ── */
  .chip { display:inline-flex; align-items:center; gap:5px; padding:4px 12px; border-radius:99px; font-size:12px; font-weight:500; border:1.5px solid; cursor:pointer; transition:all .15s; }

  /* ── STAT CARD ── */
  .stat-card {
    background:#fff; border-radius:16px; padding:20px 24px;
    border:1px solid rgba(10,22,40,.07); position:relative; overflow:hidden;
  }
  .stat-card::before {
    content:''; position:absolute; top:0; left:0; right:0; height:3px;
    background: var(--accent,var(--saffron));
  }

  /* ── HEATMAP CELL ── */
  .hm-cell { border-radius:4px; transition:all .15s; cursor:pointer; }
  .hm-cell:hover { transform:scale(1.15); }

  /* ── SHIMMER SKELETON ── */
  .skeleton {
    background: linear-gradient(90deg, #f0ede8 25%, #faf7f2 50%, #f0ede8 75%);
    background-size: 400px 100%; animation: shimmer 1.5s ease-in-out infinite;
    border-radius: 8px;
  }

  /* ── STEPS ── */
  .step-dot { width:28px; height:28px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:700; flex-shrink:0; }
  .step-line { flex:1; height:2px; background:rgba(10,22,40,.1); }

  /* ── SCROLLABLE ── */
  .scroll-x { overflow-x:auto; scrollbar-width:thin; }
  .scroll-y { overflow-y:auto; scrollbar-width:thin; }
`;

// ─── ICONS ─────────────────────────────────────────────────────────────────────
const Icon = ({ name, size = 16, color = "currentColor" }) => {
  const icons = {
    home: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    search: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
    bell: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
    user: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    chart: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
    file: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>,
    settings: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
    check: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
    arrow: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
    bookmark: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
    map: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>,
    shield: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    globe: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
    layers: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>,
    zap: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
    filter: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>,
    eye: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
    trend: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
    logout: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
    plus: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    info: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>,
    star: <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    download: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
    alert: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><triangle points="10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
    users: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    menu: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
    close: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    briefcase: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>,
    grain: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 2a8 8 0 0 1 8 8 8 8 0 0 1-8 8 8 8 0 0 1-8-8 8 8 0 0 1 8-8zm0 3a5 5 0 0 0-5 5h2a3 3 0 0 1 3-3v-2z"/></svg>,
  };
  return icons[name] || <span style={{ width: size, height: size, display: "inline-block" }} />;
};

// ─── DATA ──────────────────────────────────────────────────────────────────────
const SCHEMES = [
  { id: 1, name: "PM-KISAN Samman Nidhi", ministry: "Agriculture", category: "Agriculture & Farmer Welfare", benefit: "₹6,000/year", type: "Financial", match: 97, status: "active", deadline: "30 Apr 2026", tags: ["Farmer","Income Support"], color: T.emerald },
  { id: 2, name: "Ayushman Bharat PM-JAY", ministry: "Health & FW", category: "Health & Insurance", benefit: "₹5 Lakh Cover", type: "Insurance", match: 94, status: "applied", deadline: "Open", tags: ["Health","Family"], color: T.sky },
  { id: 3, name: "PM Awas Yojana – Gramin", ministry: "Rural Dev.", category: "Housing & Shelter", benefit: "₹1.20 Lakh", type: "Grant", match: 88, status: "active", deadline: "31 Mar 2026", tags: ["Housing","BPL"], color: T.saffron },
  { id: 4, name: "National Scholarship Portal", ministry: "Education", category: "Education & Scholarships", benefit: "₹10,000/year", type: "Scholarship", match: 82, status: "active", deadline: "15 Nov 2025", tags: ["Student","Minority"], color: "#7C3AED" },
  { id: 5, name: "Pradhan Mantri Ujjwala Yojana", ministry: "Petroleum", category: "Women & Child Dev.", benefit: "Free LPG Connection", type: "Subsidy", match: 79, status: "near-miss", deadline: "Open", tags: ["Women","BPL"], color: "#DB2777" },
  { id: 6, name: "Skill India – PMKVY", ministry: "Skill Dev.", category: "Employment & Skill Dev.", benefit: "Free Training + ₹8,000", type: "Training", match: 76, status: "active", deadline: "20 May 2026", tags: ["Youth","Employment"], color: "#0891B2" },
  { id: 7, name: "PM Matru Vandana Yojana", ministry: "WCD", category: "Women & Child Dev.", benefit: "₹5,000 Cash", type: "Financial", match: 71, status: "active", deadline: "Open", tags: ["Pregnant Women"], color: "#DB2777" },
  { id: 8, name: "Atal Pension Yojana", ministry: "Finance", category: "Social Security & Pension", benefit: "₹1,000–₹5,000/mo", type: "Pension", match: 68, status: "active", deadline: "Open", tags: ["Pension","Unorganized"], color: "#7C3AED" },
];

const APP_TIMELINE = [
  { state: "Submitted", date: "12 Jan 2026", done: true },
  { state: "Under Review", date: "20 Jan 2026", done: true },
  { state: "Documents Pending", date: "28 Jan 2026", done: true },
  { state: "Approved", date: "05 Feb 2026", done: true },
  { state: "Disbursed", date: "14 Feb 2026", done: false },
];

const STATS = [
  { label: "Total Registrations", value: "4.2M", delta: "+12%", accent: T.sky, icon: "users" },
  { label: "Schemes Matched / Day", value: "89K", delta: "+8%", accent: T.emerald, icon: "zap" },
  { label: "Applications Submitted", value: "1.8M", delta: "+21%", accent: T.saffron, icon: "file" },
  { label: "Benefits Disbursed", value: "₹923 Cr", delta: "+5%", accent: "#7C3AED", icon: "trend" },
];

const LANGS = ["हिंदी","English","தமிழ்","తెలుగు","ಕನ್ನಡ","বাংলা","मराठी","ગુજરાતી","മലയാളം","ਪੰਜਾਬੀ","اردو"];
const CATEGORIES = ["All","Agriculture","Education","Health","Housing","Women & Child","Employment","Pension","Minority"];

const NOTIFS = [
  { text: "Ayushman Bharat application approved!", time: "2h ago", type: "success" },
  { text: "PM-KISAN: Next installment due in 5 days", time: "1d ago", type: "info" },
  { text: "Upload Income Certificate for PM Awas", time: "2d ago", type: "warning" },
];

// ─── STATUS BADGE ──────────────────────────────────────────────────────────────
const StatusBadge = ({ status }) => {
  const map = {
    active:       { bg: "#DCFCE7", color: "#15803D", label: "Eligible" },
    applied:      { bg: "#DBEAFE", color: "#1D4ED8", label: "Applied" },
    "near-miss":  { bg: "#FEF9C3", color: "#854D0E", label: "Near Miss" },
    submitted:    { bg: "#DBEAFE", color: "#1D4ED8", label: "Submitted" },
    approved:     { bg: "#DCFCE7", color: "#15803D", label: "Approved" },
    rejected:     { bg: "#FEE2E2", color: "#B91C1C", label: "Rejected" },
    disbursed:    { bg: "#F0FDF4", color: "#166534", label: "Disbursed" },
    review:       { bg: "#FFF7ED", color: "#C2410C", label: "Under Review" },
  };
  const s = map[status] || { bg: "#F3F4F6", color: "#374151", label: status };
  return <span className="badge" style={{ background: s.bg, color: s.color }}>{s.label}</span>;
};

// ─── MINI CHART ────────────────────────────────────────────────────────────────
const SparkLine = ({ data, color }) => {
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * 80;
    const y = 20 - ((v - min) / (max - min || 1)) * 18;
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg width="80" height="22" viewBox="0 0 80 22">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity=".85" />
    </svg>
  );
};

// ─── DONUT CHART ───────────────────────────────────────────────────────────────
const Donut = ({ segments, size = 80 }) => {
  const r = size / 2 - 8, cx = size / 2, cy = size / 2;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      {segments.map((s, i) => {
        const dash = (s.pct / 100) * circ;
        const el = <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={s.color} strokeWidth="10"
          strokeDasharray={`${dash} ${circ - dash}`} strokeDashoffset={-offset * circ / 100}
          strokeLinecap="round" opacity=".9" />;
        offset += s.pct;
        return el;
      })}
    </svg>
  );
};

// ─── BAR CHART ─────────────────────────────────────────────────────────────────
const BarChart = ({ data }) => (
  <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 80 }}>
    {data.map((d, i) => (
      <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
        <div style={{ width: "100%", background: d.color, borderRadius: "4px 4px 0 0", height: `${d.pct}%`, minHeight: 4, opacity: .9, transition: "height .6s" + i * 0.05 + "s" }} />
        <span style={{ fontSize: 10, color: T.slate }}>{d.label}</span>
      </div>
    ))}
  </div>
);

// ─── HEATMAP ───────────────────────────────────────────────────────────────────
const HeatMap = () => {
  const states = [
    ["UP","Bihar","MP","Raj","MH","WB","AP","TN","KA","GJ"],
    [90, 85, 78, 72, 88, 65, 70, 82, 76, 91],
  ];
  const getColor = (v) => {
    if (v > 85) return `rgba(13,122,95,${v/100})`;
    if (v > 70) return `rgba(26,143,227,${v/100})`;
    return `rgba(232,130,12,${v/100})`;
  };
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      {states[0].map((s, i) => (
        <div key={s} className="hm-cell tooltip-wrap" style={{ width: 54, height: 40, background: getColor(states[1][i]), borderRadius: 8, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: "#fff" }}>{s}</span>
          <span style={{ fontSize: 10, color: "rgba(255,255,255,.8)" }}>{states[1][i]}%</span>
          <span className="tt">{states[1][i]}% coverage</span>
        </div>
      ))}
    </div>
  );
};

// ─── SIDEBAR ───────────────────────────────────────────────────────────────────
const Sidebar = ({ active, setActive, role, sidebarOpen, setSidebarOpen }) => {
  const citizenLinks = [
    { id: "dashboard", icon: "home", label: "Dashboard" },
    { id: "schemes", icon: "layers", label: "Discover Schemes" },
    { id: "applications", icon: "file", label: "My Applications" },
    { id: "profile", icon: "user", label: "My Profile" },
    { id: "documents", icon: "shield", label: "Document Vault" },
    { id: "analytics", icon: "chart", label: "Benefits Summary" },
  ];
  const adminLinks = [
    { id: "admin-dash", icon: "chart", label: "Overview" },
    { id: "admin-schemes", icon: "layers", label: "Manage Schemes" },
    { id: "admin-users", icon: "users", label: "Citizens" },
    { id: "admin-heatmap", icon: "map", label: "Geographic View" },
    { id: "admin-alerts", icon: "bell", label: "Alerts" },
    { id: "admin-reports", icon: "file", label: "Reports" },
  ];
  const links = role === "admin" ? adminLinks : citizenLinks;

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div onClick={() => setSidebarOpen(false)}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.5)", zIndex: 29 }} />
      )}
      <aside style={{
        position: "fixed", top: 0, left: sidebarOpen ? 0 : -260, width: 240, height: "100vh",
        background: T.navy, display: "flex", flexDirection: "column", zIndex: 30,
        transition: "left .25s cubic-bezier(.4,0,.2,1)",
        boxShadow: "4px 0 24px rgba(0,0,0,.18)",
      }}>
        {/* Logo */}
        <div style={{ padding: "22px 20px 16px", borderBottom: "1px solid rgba(255,255,255,.07)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: `linear-gradient(135deg,${T.saffron},${T.gold})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name="globe" size={18} color="#fff" />
            </div>
            <div>
              <div className="font-display" style={{ color: "#fff", fontWeight: 700, fontSize: 14, lineHeight: 1.2 }}>SchemeConnect</div>
              <div style={{ fontSize: 10, color: T.saffron, fontWeight: 600, letterSpacing: ".5px" }}>
                {role === "admin" ? "ADMIN PORTAL" : "CITIZEN PORTAL"}
              </div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "12px 12px", overflowY: "auto" }}>
          <div style={{ fontSize: 10, color: "rgba(255,255,255,.3)", fontWeight: 700, letterSpacing: ".8px", textTransform: "uppercase", padding: "8px 8px 4px", marginBottom: 4 }}>
            {role === "admin" ? "Management" : "My Space"}
          </div>
          {links.map(l => (
            <button key={l.id} className={`nav-link ${active === l.id ? "active" : ""}`}
              onClick={() => { setActive(l.id); setSidebarOpen(false); }}
              style={{ width: "100%", marginBottom: 2 }}>
              <Icon name={l.icon} size={16} color="currentColor" />
              {l.label}
            </button>
          ))}
          <div style={{ marginTop: 20, borderTop: "1px solid rgba(255,255,255,.07)", paddingTop: 12 }}>
            <button className="nav-link" style={{ width: "100%" }}>
              <Icon name="settings" size={16} color="currentColor" />Settings
            </button>
            <button className="nav-link" style={{ width: "100%", color: "rgba(192,57,43,.8)" }}>
              <Icon name="logout" size={16} color="rgba(192,57,43,.8)" />Sign Out
            </button>
          </div>
        </nav>

        {/* Footer tag */}
        <div style={{ padding: "12px 16px", borderTop: "1px solid rgba(255,255,255,.07)", fontSize: 10, color: "rgba(255,255,255,.25)", textAlign: "center" }}>
          Digital India Initiative · v1.0
        </div>
      </aside>
    </>
  );
};

// ─── TOP BAR ───────────────────────────────────────────────────────────────────
const TopBar = ({ activePage, role, notifOpen, setNotifOpen, sidebarOpen, setSidebarOpen, lang, setLang }) => {
  const titles = {
    dashboard: "Citizen Dashboard", schemes: "Discover Schemes",
    applications: "My Applications", profile: "My Profile",
    documents: "Document Vault", analytics: "Benefits Summary",
    "admin-dash": "Admin Overview", "admin-schemes": "Manage Schemes",
    "admin-users": "Citizens Database", "admin-heatmap": "Geographic Coverage",
    "admin-alerts": "System Alerts", "admin-reports": "Reports",
  };
  return (
    <header style={{
      position: "fixed", top: 0, left: 240, right: 0, height: 60,
      background: "rgba(253,252,250,.95)", backdropFilter: "blur(12px)",
      borderBottom: "1px solid rgba(10,22,40,.08)", zIndex: 20,
      display: "flex", alignItems: "center", padding: "0 24px", gap: 16,
    }}>
      <button className="btn btn-ghost btn-sm" style={{ padding: "7px", borderRadius: 8, border: "none" }}
        onClick={() => setSidebarOpen(!sidebarOpen)}>
        <Icon name="menu" size={18} color={T.navy} />
      </button>
      <div className="font-display" style={{ fontWeight: 700, fontSize: 16, color: T.navy, flex: 1 }}>
        {titles[activePage] || "SchemeConnect"}
      </div>

      {/* Lang selector */}
      <select className="select" value={lang} onChange={e => setLang(e.target.value)}
        style={{ padding: "6px 32px 6px 10px", fontSize: 12, width: "auto" }}>
        {LANGS.map(l => <option key={l}>{l}</option>)}
      </select>

      {/* Search */}
      <div style={{ position: "relative" }}>
        <Icon name="search" size={14} color={T.slate} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)" }} />
        <input className="input" placeholder="Search schemes..." style={{ paddingLeft: 32, width: 200, fontSize: 13 }} />
      </div>

      {/* Notif */}
      <div style={{ position: "relative" }}>
        <button className="btn btn-ghost btn-sm" style={{ border: "none", padding: 8, position: "relative" }}
          onClick={() => setNotifOpen(!notifOpen)}>
          <Icon name="bell" size={18} color={T.navy} />
          <span className="notif-dot" style={{ position: "absolute", top: 6, right: 6 }} />
        </button>
        {notifOpen && (
          <div className="card fadeIn" style={{ position: "absolute", right: 0, top: "calc(100%+8px)", width: 300, padding: 0, overflow: "hidden" }}>
            <div style={{ padding: "12px 16px", borderBottom: "1px solid rgba(10,22,40,.08)", fontWeight: 700, fontSize: 13 }}>Notifications</div>
            {NOTIFS.map((n, i) => (
              <div key={i} style={{ padding: "12px 16px", borderBottom: i < NOTIFS.length-1 ? "1px solid rgba(10,22,40,.06)" : "none", display: "flex", gap: 10, alignItems: "flex-start" }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", marginTop: 4, flexShrink: 0, background: n.type === "success" ? T.emerald : n.type === "warning" ? T.saffron : T.sky }} />
                <div>
                  <div style={{ fontSize: 12.5, color: T.navy }}>{n.text}</div>
                  <div style={{ fontSize: 11, color: T.slate, marginTop: 2 }}>{n.time}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Avatar */}
      <div style={{ width: 34, height: 34, borderRadius: "50%", background: `linear-gradient(135deg,${T.sky},${T.navyLt})`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}>
        <Icon name="user" size={16} color="#fff" />
      </div>
    </header>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// PAGES
// ═══════════════════════════════════════════════════════════════════════════════

// ─── LANDING PAGE ──────────────────────────────────────────────────────────────
const LandingPage = ({ onLogin }) => {
  const [tab, setTab] = useState("citizen");

  const features = [
    { icon: "zap", title: "Instant Eligibility Match", desc: "AI-powered engine matches your profile to 500+ schemes in under 2 seconds.", color: T.saffron },
    { icon: "globe", title: "10+ Regional Languages", desc: "Full support for Hindi, Tamil, Telugu, Bengali, Urdu and more.", color: T.sky },
    { icon: "shield", title: "Aadhaar eKYC Verified", desc: "Secure identity verification integrated with UIDAI and DigiLocker.", color: T.emerald },
    { icon: "trend", title: "Real-time Status Tracking", desc: "Live updates on application status via SMS, email and push.", color: "#7C3AED" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: T.chalk, fontFamily: "'DM Sans',sans-serif" }}>
      {/* HERO */}
      <div style={{
        background: `linear-gradient(135deg, ${T.navy} 0%, ${T.navyMid} 55%, ${T.navyLt} 100%)`,
        padding: "0 0 80px", position: "relative", overflow: "hidden",
      }}>
        {/* Decorative blobs */}
        <div style={{ position: "absolute", top: -80, right: -80, width: 400, height: 400, borderRadius: "50%", background: `radial-gradient(circle,${T.saffron}22,transparent 70%)`, pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -60, left: -40, width: 300, height: 300, borderRadius: "50%", background: `radial-gradient(circle,${T.sky}18,transparent 70%)`, pointerEvents: "none" }} />

        {/* Nav */}
        <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 60px", borderBottom: "1px solid rgba(255,255,255,.07)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: `linear-gradient(135deg,${T.saffron},${T.gold})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name="globe" size={20} color="#fff" />
            </div>
            <span className="font-display" style={{ color: "#fff", fontWeight: 800, fontSize: 20 }}>SchemeConnect</span>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <button className="btn btn-ghost" style={{ color: "rgba(255,255,255,.8)", borderColor: "rgba(255,255,255,.2)" }} onClick={() => onLogin("citizen")}>Citizen Login</button>
            <button className="btn btn-primary" onClick={() => onLogin("admin")}>Admin Portal</button>
          </div>
        </nav>

        {/* Hero content */}
        <div style={{ maxWidth: 760, margin: "60px auto 0", padding: "0 40px", textAlign: "center" }}>
          <div className="badge fadeUp" style={{ background: "rgba(232,130,12,.18)", color: T.saffronLt, marginBottom: 20 }}>
            <span>🇮🇳</span> Digital India Initiative
          </div>
          <h1 className="font-display fadeUp" style={{ color: "#fff", fontSize: "clamp(32px,5vw,58px)", fontWeight: 800, lineHeight: 1.1, animationDelay: ".1s", marginBottom: 20 }}>
            Find Every Scheme<br />
            <span style={{ background: `linear-gradient(90deg,${T.saffron},${T.gold})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              You Deserve
            </span>
          </h1>
          <p className="fadeUp" style={{ color: "rgba(255,255,255,.65)", fontSize: 17, lineHeight: 1.7, animationDelay: ".2s", marginBottom: 36 }}>
            Millions of eligible citizens miss out on welfare benefits. SchemeConnect instantly maps your profile to 500+ national &amp; state schemes — in your language, in real time.
          </p>
          <div className="fadeUp" style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", animationDelay: ".3s" }}>
            <button className="btn btn-primary" style={{ padding: "13px 30px", fontSize: 15 }} onClick={() => onLogin("citizen")}>
              Check My Eligibility <Icon name="arrow" size={16} color="#fff" />
            </button>
            <button className="btn btn-ghost" style={{ color: "rgba(255,255,255,.8)", borderColor: "rgba(255,255,255,.2)", padding: "13px 28px", fontSize: 15 }}>
              <Icon name="eye" size={16} color="currentColor" /> Watch Demo
            </button>
          </div>

          {/* Stats strip */}
          <div className="fadeUp" style={{ display: "flex", justifyContent: "center", gap: 48, marginTop: 52, animationDelay: ".4s" }}>
            {[["4.2M+","Citizens Enrolled"],["500+","Active Schemes"],["₹923 Cr","Benefits Disbursed"]].map(([n,l]) => (
              <div key={l} style={{ textAlign: "center" }}>
                <div className="font-display" style={{ color: T.saffronLt, fontSize: 26, fontWeight: 800 }}>{n}</div>
                <div style={{ color: "rgba(255,255,255,.5)", fontSize: 12, marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "64px 40px" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h2 className="font-display" style={{ fontSize: 34, fontWeight: 800, color: T.navy }}>Everything You Need</h2>
          <p style={{ color: T.slate, marginTop: 8, fontSize: 15 }}>A complete platform for citizens to discover, apply, and track government schemes.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 20 }}>
          {features.map((f, i) => (
            <div key={i} className="card fadeUp" style={{ padding: "24px 20px", animationDelay: `${i * .1}s` }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: `${f.color}15`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                <Icon name={f.icon} size={20} color={f.color} />
              </div>
              <div className="font-display" style={{ fontWeight: 700, fontSize: 15, marginBottom: 6, color: T.navy }}>{f.title}</div>
              <div style={{ fontSize: 13, color: T.slate, lineHeight: 1.6 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* SIGN UP / LOGIN PANEL */}
      <div style={{ maxWidth: 480, margin: "0 auto 80px", padding: "0 20px" }}>
        <div className="card" style={{ padding: 32 }}>
          <div style={{ display: "flex", gap: 4, background: T.pearl, borderRadius: 10, padding: 4, marginBottom: 24 }}>
            {["citizen","operator"].map(t => (
              <button key={t} onClick={() => setTab(t)}
                style={{ flex: 1, padding: "9px", borderRadius: 8, border: "none", cursor: "pointer", fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 13,
                  background: tab === t ? "#fff" : "transparent",
                  color: tab === t ? T.navy : T.slate,
                  boxShadow: tab === t ? "0 1px 6px rgba(0,0,0,.1)" : "none", transition: "all .2s" }}>
                {t === "citizen" ? "Citizen" : "CSC Operator"}
              </button>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: T.slate, display: "block", marginBottom: 6 }}>MOBILE NUMBER</label>
              <input className="input" placeholder="+91 98765 43210" />
            </div>
            <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center", padding: "13px" }} onClick={() => onLogin("citizen")}>
              Get OTP <Icon name="arrow" size={15} color="#fff" />
            </button>
            <div style={{ textAlign: "center", fontSize: 12, color: T.slate }}>or</div>
            <button className="btn btn-ghost" style={{ width: "100%", justifyContent: "center" }}>
              <Icon name="shield" size={15} color={T.navy} /> Login with Aadhaar eKYC
            </button>
            <div style={{ textAlign: "center", fontSize: 11, color: T.slateXl }}>
              Secured under DPDP Act 2023 · 256-bit encrypted
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── CITIZEN DASHBOARD ─────────────────────────────────────────────────────────
const CitizenDashboard = () => {
  const completeness = 74;
  const earned = [
    { label: "PM-KISAN", amount: "₹6,000", color: T.emerald },
    { label: "Ayushman", amount: "₹5 Lakh", color: T.sky },
    { label: "PMUY", amount: "₹1,600", color: T.saffron },
  ];

  return (
    <div className="fadeIn">
      {/* Welcome strip */}
      <div style={{ background: `linear-gradient(120deg,${T.navy},${T.navyLt})`, borderRadius: 18, padding: "24px 28px", marginBottom: 24, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
        <div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,.5)", fontWeight: 600, letterSpacing: ".5px", marginBottom: 4 }}>WELCOME BACK</div>
          <div className="font-display" style={{ fontSize: 22, fontWeight: 800, color: "#fff" }}>Priya Sharma 🙏</div>
          <div style={{ fontSize: 13, color: "rgba(255,255,255,.6)", marginTop: 4 }}>Patna District, Bihar · BPL · Farmer</div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <div style={{ background: "rgba(255,255,255,.08)", borderRadius: 12, padding: "12px 18px", textAlign: "center" }}>
            <div className="font-display" style={{ color: T.saffronLt, fontSize: 22, fontWeight: 800 }}>8</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,.5)" }}>Eligible Schemes</div>
          </div>
          <div style={{ background: "rgba(255,255,255,.08)", borderRadius: 12, padding: "12px 18px", textAlign: "center" }}>
            <div className="font-display" style={{ color: T.emeraldLt, fontSize: 22, fontWeight: 800 }}>3</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,.5)" }}>Applied</div>
          </div>
        </div>
      </div>

      {/* Profile completeness */}
      <div className="card" style={{ padding: "20px 24px", marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <div style={{ fontWeight: 700, fontSize: 14 }}>Profile Completeness</div>
          <div className="font-mono" style={{ color: T.saffron, fontWeight: 700, fontSize: 16 }}>{completeness}%</div>
        </div>
        <div className="progress-track" style={{ height: 10 }}>
          <div className="progress-fill" style={{ width: `${completeness}%`, background: `linear-gradient(90deg,${T.saffron},${T.gold})` }} />
        </div>
        <div style={{ fontSize: 12, color: T.slate, marginTop: 8 }}>Add Income Certificate &amp; Caste Certificate to unlock 4 more schemes</div>
      </div>

      {/* Quick stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 14, marginBottom: 24 }}>
        {[
          { label: "Matched Schemes", v: "8", color: T.sky, spark: [40,55,48,70,62,88,80] },
          { label: "Benefits Earned", v: "₹13.6K", color: T.emerald, spark: [20,30,28,45,55,60,70] },
          { label: "Applications", v: "3", color: T.saffron, spark: [1,1,2,2,3,3,3] },
          { label: "Docs Uploaded", v: "5/8", color: "#7C3AED", spark: [2,2,3,3,4,5,5] },
        ].map((s, i) => (
          <div key={i} className="stat-card" style={{ "--accent": s.color }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: 11, color: T.slate, fontWeight: 600, letterSpacing: ".4px", textTransform: "uppercase", marginBottom: 6 }}>{s.label}</div>
                <div className="font-display" style={{ fontSize: 22, fontWeight: 800, color: T.navy }}>{s.v}</div>
              </div>
              <SparkLine data={s.spark} color={s.color} />
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Top matched schemes */}
        <div className="card" style={{ padding: "20px 24px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <div className="font-display" style={{ fontWeight: 700, fontSize: 15 }}>Top Matched Schemes</div>
            <span style={{ fontSize: 12, color: T.sky, cursor: "pointer", fontWeight: 600 }}>View All →</span>
          </div>
          {SCHEMES.slice(0,4).map(s => (
            <div key={s.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: "1px solid rgba(10,22,40,.06)" }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: `${s.color}15`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon name="briefcase" size={16} color={s.color} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: T.navy, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{s.name}</div>
                <div style={{ fontSize: 11, color: T.slate }}>{s.benefit}</div>
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, color: T.emerald }}>{s.match}%</div>
            </div>
          ))}
        </div>

        {/* Benefits received */}
        <div className="card" style={{ padding: "20px 24px" }}>
          <div className="font-display" style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Benefits Received</div>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
            <Donut segments={[{ pct: 45, color: T.emerald }, { pct: 35, color: T.sky }, { pct: 20, color: T.saffron }]} size={100} />
          </div>
          {earned.map((e, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <div style={{ width: 10, height: 10, borderRadius: 3, background: e.color, flexShrink: 0 }} />
              <div style={{ flex: 1, fontSize: 13, color: T.navy }}>{e.label}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: T.navy }}>{e.amount}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── SCHEME DISCOVERY ──────────────────────────────────────────────────────────
const SchemeDiscovery = () => {
  const [cat, setCat] = useState("All");
  const [search, setSearch] = useState("");
  const [bookmarked, setBookmarked] = useState(new Set());

  const filtered = SCHEMES.filter(s =>
    (cat === "All" || s.category.includes(cat)) &&
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fadeIn">
      {/* Filters */}
      <div className="card" style={{ padding: "16px 20px", marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <div style={{ position: "relative", flex: "1 1 220px" }}>
            <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)" }}><Icon name="search" size={14} color={T.slate} /></span>
            <input className="input" value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search schemes by name, ministry..." style={{ paddingLeft: 32 }} />
          </div>
          <select className="select" style={{ flex: "0 0 auto" }}>
            <option>All States</option><option>Bihar</option><option>Uttar Pradesh</option><option>Maharashtra</option>
          </select>
          <select className="select" style={{ flex: "0 0 auto" }}>
            <option>All Benefits</option><option>Financial Aid</option><option>Insurance</option><option>Training</option>
          </select>
          <button className="btn btn-ghost btn-sm">
            <Icon name="filter" size={13} color={T.navy} /> Filters
          </button>
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setCat(c)}
              style={{ padding: "5px 14px", borderRadius: 99, border: "1.5px solid", cursor: "pointer", fontFamily: "'DM Sans',sans-serif", fontSize: 12, fontWeight: 600, transition: "all .15s",
                background: cat === c ? T.saffron : "transparent",
                borderColor: cat === c ? T.saffron : "rgba(10,22,40,.12)",
                color: cat === c ? "#fff" : T.navy }}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <div style={{ fontSize: 13, color: T.slate, marginBottom: 16, fontWeight: 500 }}>
        Showing <strong style={{ color: T.navy }}>{filtered.length}</strong> schemes matched to your profile
      </div>

      {/* Scheme cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 16 }}>
        {filtered.map((s, i) => (
          <div key={s.id} className="card slideIn" style={{ padding: "20px", animationDelay: `${i * .06}s` }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: `${s.color}15`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon name="briefcase" size={18} color={s.color} />
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: T.navy, lineHeight: 1.3 }}>{s.name}</div>
                  <div style={{ fontSize: 11, color: T.slate }}>{s.ministry}</div>
                </div>
              </div>
              <button onClick={() => setBookmarked(b => { const n = new Set(b); b.has(s.id) ? n.delete(s.id) : n.add(s.id); return n; })} style={{ background: "none", border: "none", cursor: "pointer", color: bookmarked.has(s.id) ? T.saffron : T.slateXl }}>
                <Icon name="bookmark" size={16} color="currentColor" />
              </button>
            </div>

            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
              <StatusBadge status={s.status} />
              <span className="badge" style={{ background: `${s.color}12`, color: s.color }}>{s.type}</span>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: T.pearl, borderRadius: 10, padding: "10px 14px", marginBottom: 14 }}>
              <div>
                <div style={{ fontSize: 10, color: T.slate, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".4px" }}>Benefit</div>
                <div style={{ fontSize: 15, fontWeight: 800, color: T.navy, fontFamily: "'Syne',sans-serif" }}>{s.benefit}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 10, color: T.slate, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".4px" }}>Match</div>
                <div style={{ fontSize: 15, fontWeight: 800, color: T.emerald, fontFamily: "'Syne',sans-serif" }}>{s.match}%</div>
              </div>
            </div>

            {/* Match bar */}
            <div className="progress-track" style={{ marginBottom: 14 }}>
              <div className="progress-fill" style={{ width: `${s.match}%`, background: s.match > 85 ? T.emerald : s.match > 70 ? T.sky : T.saffron }} />
            </div>

            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
              {s.tags.map(t => <span key={t} className="badge" style={{ background: "rgba(10,22,40,.05)", color: T.slate }}>{t}</span>)}
            </div>

            {s.deadline !== "Open" && (
              <div style={{ fontSize: 11, color: T.crimson, fontWeight: 600, marginBottom: 12 }}>
                ⏰ Deadline: {s.deadline}
              </div>
            )}

            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn btn-primary btn-sm" style={{ flex: 1, justifyContent: "center" }}>
                Apply Now
              </button>
              <button className="btn btn-ghost btn-sm">
                <Icon name="info" size={13} color={T.navy} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── APPLICATION TRACKER ───────────────────────────────────────────────────────
const ApplicationTracker = () => {
  const apps = [
    { name: "Ayushman Bharat PM-JAY", id: "APP-2026-0041", state: "approved", date: "05 Feb 2026", ministry: "Health & FW", color: T.sky },
    { name: "PM-KISAN Samman Nidhi", id: "APP-2026-0028", state: "disbursed", date: "14 Jan 2026", ministry: "Agriculture", color: T.emerald },
    { name: "PM Awas Yojana – Gramin", id: "APP-2026-0067", state: "review", date: "22 Feb 2026", ministry: "Rural Dev.", color: T.saffron },
  ];

  return (
    <div className="fadeIn">
      {/* Summary row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: 14, marginBottom: 24 }}>
        {[["3","Total Applied",T.sky],["1","Approved",T.emerald],["1","Under Review",T.saffron],["1","Disbursed","#7C3AED"]].map(([n,l,c]) => (
          <div key={l} className="stat-card" style={{ "--accent": c }}>
            <div className="font-display" style={{ fontSize: 26, fontWeight: 800, color: T.navy }}>{n}</div>
            <div style={{ fontSize: 12, color: T.slate, marginTop: 2 }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Application list */}
      {apps.map((a, idx) => (
        <div key={a.id} className="card" style={{ padding: "20px 24px", marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 18 }}>
            <div style={{ display: "flex", gap: 12 }}>
              <div style={{ width: 42, height: 42, borderRadius: 12, background: `${a.color}15`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name="file" size={18} color={a.color} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, color: T.navy }}>{a.name}</div>
                <div style={{ fontSize: 12, color: T.slate }}>{a.ministry} · <span className="font-mono" style={{ fontSize: 11 }}>{a.id}</span></div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <StatusBadge status={a.state} />
              <button className="btn btn-ghost btn-sm">
                <Icon name="download" size={12} color={T.navy} /> PDF
              </button>
            </div>
          </div>

          {/* Timeline – only show for first app */}
          {idx === 0 && (
            <div style={{ overflowX: "auto" }}>
              <div style={{ display: "flex", alignItems: "center", minWidth: 480, padding: "0 4px" }}>
                {APP_TIMELINE.map((step, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", flex: i < APP_TIMELINE.length - 1 ? 1 : 0 }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                      <div className="step-dot" style={{ background: step.done ? T.emerald : "rgba(10,22,40,.1)", color: step.done ? "#fff" : T.slate }}>
                        {step.done ? <Icon name="check" size={12} color="#fff" /> : i + 1}
                      </div>
                      <div style={{ fontSize: 10, fontWeight: 600, color: step.done ? T.navy : T.slate, textAlign: "center", width: 80 }}>{step.state}</div>
                      <div style={{ fontSize: 10, color: T.slateXl }}>{step.date}</div>
                    </div>
                    {i < APP_TIMELINE.length - 1 && (
                      <div className="step-line" style={{ background: step.done ? T.emerald : "rgba(10,22,40,.1)", margin: "0 4px", marginBottom: 28 }} />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {idx !== 0 && (
            <div style={{ fontSize: 12, color: T.slate }}>Last updated: {a.date}</div>
          )}
        </div>
      ))}
    </div>
  );
};

// ─── PROFILE PAGE ──────────────────────────────────────────────────────────────
const ProfilePage = () => {
  const sections = [
    { title: "Personal", icon: "user", color: T.sky, fields: [["Full Name","Priya Sharma"],["Date of Birth","14 August 1990"],["Gender","Female"],["Marital Status","Married"],["Religion","Hindu"],["Caste Category","OBC"],["Disability Status","None"]] },
    { title: "Location", icon: "map", color: T.emerald, fields: [["State","Bihar"],["District","Patna"],["Block/Tehsil","Danapur"],["Village","Khagaul"],["Pin Code","801105"],["Area Type","Rural"]] },
    { title: "Economic", icon: "chart", color: T.saffron, fields: [["Annual Income","₹1,80,000"],["BPL Status","Yes (BPL)"],["Land Owned","0.5 Acres"],["Employment Type","Self-Employed"],["Occupation","Farmer"]] },
    { title: "Education", icon: "layers", color: "#7C3AED", fields: [["Highest Qualification","Secondary (Class 10)"],["Institution","Government High School"],["Year of Completion","2006"]] },
  ];

  return (
    <div className="fadeIn">
      {/* Profile header */}
      <div className="card" style={{ padding: "24px", marginBottom: 24, display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
        <div style={{ width: 72, height: 72, borderRadius: "50%", background: `linear-gradient(135deg,${T.sky},${T.navyLt})`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Icon name="user" size={30} color="#fff" />
        </div>
        <div style={{ flex: 1 }}>
          <div className="font-display" style={{ fontSize: 22, fontWeight: 800, color: T.navy }}>Priya Sharma</div>
          <div style={{ fontSize: 13, color: T.slate, marginTop: 3 }}>Mobile: +91 98765 43210 · Aadhaar: ••••-••••-7890</div>
          <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
            <span className="badge" style={{ background: "#DCFCE7", color: "#15803D" }}>✓ Aadhaar Verified</span>
            <span className="badge" style={{ background: "#DBEAFE", color: "#1D4ED8" }}>✓ Mobile Verified</span>
            <span className="badge" style={{ background: "#FEF9C3", color: "#854D0E" }}>⚠ Email Not Linked</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn btn-primary btn-sm">Edit Profile</button>
          <button className="btn btn-ghost btn-sm"><Icon name="download" size={12} color={T.navy} /></button>
        </div>
      </div>

      {/* Completeness */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(120px,1fr))", gap: 14, marginBottom: 24 }}>
        {[["74%","Completeness",T.saffron],["8","Eligible Schemes",T.emerald],["5","Docs Uploaded",T.sky],["3","Applied",T.navyLt]].map(([v,l,c]) => (
          <div key={l} className="stat-card" style={{ "--accent": c }}>
            <div className="font-display" style={{ fontSize: 24, fontWeight: 800, color: T.navy }}>{v}</div>
            <div style={{ fontSize: 12, color: T.slate, marginTop: 2 }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Sections grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 16 }}>
        {sections.map((sec, i) => (
          <div key={i} className="card" style={{ padding: "20px 24px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16, paddingBottom: 12, borderBottom: "1px solid rgba(10,22,40,.07)" }}>
              <div style={{ width: 32, height: 32, borderRadius: 9, background: `${sec.color}12`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name={sec.icon} size={15} color={sec.color} />
              </div>
              <div className="font-display" style={{ fontWeight: 700, fontSize: 14 }}>{sec.title}</div>
              <button className="btn btn-ghost btn-sm" style={{ marginLeft: "auto" }}>Edit</button>
            </div>
            {sec.fields.map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: "1px solid rgba(10,22,40,.04)" }}>
                <span style={{ fontSize: 12, color: T.slate }}>{k}</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: T.navy }}>{v}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── ADMIN DASHBOARD ───────────────────────────────────────────────────────────
const AdminDashboard = () => {
  const barData = [
    { label:"Jan", pct:45, color:T.sky }, { label:"Feb", pct:60, color:T.sky },
    { label:"Mar", pct:55, color:T.sky }, { label:"Apr", pct:78, color:T.saffron },
    { label:"May", pct:85, color:T.saffron }, { label:"Jun", pct:72, color:T.emerald },
    { label:"Jul", pct:90, color:T.emerald },
  ];

  return (
    <div className="fadeIn">
      {/* KPI stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 16, marginBottom: 24 }}>
        {STATS.map((s, i) => (
          <div key={i} className="stat-card" style={{ "--accent": s.accent }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: 11, color: T.slate, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".4px", marginBottom: 6 }}>{s.label}</div>
                <div className="font-display" style={{ fontSize: 26, fontWeight: 800, color: T.navy }}>{s.value}</div>
                <div style={{ fontSize: 12, color: T.emerald, fontWeight: 600, marginTop: 4 }}>{s.delta} vs last month</div>
              </div>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: `${s.accent}10`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name={s.icon} size={18} color={s.accent} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20, marginBottom: 20 }}>
        {/* Bar chart */}
        <div className="card" style={{ padding: "20px 24px" }}>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6 }}>Applications Submitted (2026)</div>
          <div style={{ fontSize: 12, color: T.slate, marginBottom: 16 }}>Monthly breakdown with scheme-wise attribution</div>
          <BarChart data={barData} />
        </div>

        {/* Scheme breakdown donut */}
        <div className="card" style={{ padding: "20px 24px" }}>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Scheme Category Mix</div>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}>
            <Donut segments={[
              { pct: 28, color: T.emerald }, { pct: 22, color: T.sky },
              { pct: 18, color: T.saffron }, { pct: 15, color: "#7C3AED" },
              { pct: 17, color: "#DB2777" }
            ]} size={110} />
          </div>
          {[["Agriculture",28,T.emerald],["Health",22,T.sky],["Housing",18,T.saffron],["Education",15,"#7C3AED"],["Others",17,"#DB2777"]].map(([l,p,c]) => (
            <div key={l} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <div style={{ width: 8, height: 8, borderRadius: 2, background: c, flexShrink: 0 }} />
              <span style={{ fontSize: 12, flex: 1, color: T.navy }}>{l}</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: T.navy }}>{p}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Geographic heatmap */}
      <div className="card" style={{ padding: "20px 24px", marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>Geographic Coverage — District/State Level</div>
            <div style={{ fontSize: 12, color: T.slate, marginTop: 2 }}>Beneficiary coverage % by state</div>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 11 }}>
            <span style={{ display: "flex", gap: 4, alignItems: "center" }}><span style={{ width: 10, height: 10, borderRadius: 3, background: T.emerald, display: "inline-block" }} />High (86–100%)</span>
            <span style={{ display: "flex", gap: 4, alignItems: "center" }}><span style={{ width: 10, height: 10, borderRadius: 3, background: T.sky, display: "inline-block" }} />Mid (71–85%)</span>
            <span style={{ display: "flex", gap: 4, alignItems: "center" }}><span style={{ width: 10, height: 10, borderRadius: 3, background: T.saffron, display: "inline-block" }} />Low (&lt;70%)</span>
          </div>
        </div>
        <HeatMap />
      </div>

      {/* Recent applications table */}
      <div className="card" style={{ padding: "20px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={{ fontWeight: 700, fontSize: 15 }}>Recent Applications</div>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn btn-ghost btn-sm"><Icon name="filter" size={12} color={T.navy} /> Filter</button>
            <button className="btn btn-ghost btn-sm"><Icon name="download" size={12} color={T.navy} /> Export</button>
          </div>
        </div>
        <div className="scroll-x">
          <table className="table">
            <thead>
              <tr>
                <th>Citizen</th><th>Scheme</th><th>State</th><th>Date</th><th>Status</th><th>Action</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Priya Sharma","Ayushman Bharat","Bihar","12 Feb 2026","approved"],
                ["Ravi Kumar","PM-KISAN","UP","10 Feb 2026","disbursed"],
                ["Meena Devi","PM Awas Yojana","Raj","08 Feb 2026","review"],
                ["Suresh Yadav","Ujjwala Yojana","MP","05 Feb 2026","submitted"],
                ["Fatima Begum","NSP Scholarship","WB","02 Feb 2026","approved"],
              ].map(([name,scheme,state,date,status]) => (
                <tr key={name}>
                  <td><div style={{ fontWeight: 600, fontSize: 13 }}>{name}</div></td>
                  <td><div style={{ fontSize: 13, color: T.slate }}>{scheme}</div></td>
                  <td><div style={{ fontSize: 12 }}>{state}</div></td>
                  <td><div style={{ fontSize: 12, color: T.slate }}>{date}</div></td>
                  <td><StatusBadge status={status} /></td>
                  <td><button className="btn btn-ghost btn-sm"><Icon name="eye" size={12} color={T.navy} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ─── ADMIN SCHEME MANAGER ──────────────────────────────────────────────────────
const AdminSchemes = () => (
  <div className="fadeIn">
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
      <div>
        <div className="font-display" style={{ fontWeight: 800, fontSize: 20 }}>Scheme Management</div>
        <div style={{ fontSize: 13, color: T.slate, marginTop: 2 }}>500+ active national &amp; state schemes</div>
      </div>
      <button className="btn btn-primary"><Icon name="plus" size={15} color="#fff" /> Add Scheme</button>
    </div>
    <div className="card" style={{ padding: 0, overflow: "hidden" }}>
      <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(10,22,40,.08)", display: "flex", gap: 12, flexWrap: "wrap" }}>
        <input className="input" placeholder="Search schemes..." style={{ flex: "1 1 200px" }} />
        <select className="select"><option>All Ministries</option><option>Agriculture</option><option>Health</option></select>
        <select className="select"><option>All States</option><option>Bihar</option><option>UP</option></select>
        <button className="btn btn-ghost btn-sm"><Icon name="filter" size={13} color={T.navy} /></button>
      </div>
      <div className="scroll-x">
        <table className="table">
          <thead>
            <tr><th>Scheme Name</th><th>Ministry</th><th>Category</th><th>Benefit</th><th>Active</th><th>Applications</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {SCHEMES.map(s => (
              <tr key={s.id}>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: s.color, flexShrink: 0 }} />
                    <span style={{ fontWeight: 600, fontSize: 13 }}>{s.name}</span>
                  </div>
                </td>
                <td style={{ fontSize: 12, color: T.slate }}>{s.ministry}</td>
                <td><span className="badge" style={{ background: `${s.color}12`, color: s.color, fontSize: 10 }}>{s.category.split(" ")[0]}</span></td>
                <td style={{ fontSize: 13, fontWeight: 600, color: T.emerald }}>{s.benefit}</td>
                <td>
                  <div style={{ width: 36, height: 20, borderRadius: 99, background: s.id % 2 === 0 ? T.emerald : "rgba(10,22,40,.15)", cursor: "pointer", position: "relative" }}>
                    <div style={{ width: 14, height: 14, borderRadius: "50%", background: "#fff", position: "absolute", top: 3, left: s.id % 2 === 0 ? 19 : 3, transition: "left .2s", boxShadow: "0 1px 3px rgba(0,0,0,.2)" }} />
                  </div>
                </td>
                <td><span className="font-mono" style={{ fontSize: 12, color: T.navy }}>{(s.match * 412).toLocaleString()}</span></td>
                <td>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button className="btn btn-ghost btn-sm"><Icon name="eye" size={12} color={T.navy} /></button>
                    <button className="btn btn-ghost btn-sm">Edit</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

// ─── DOCUMENT VAULT ────────────────────────────────────────────────────────────
const DocumentVault = () => {
  const docs = [
    { name: "Aadhaar Card", status: "verified", expiry: "Lifetime", size: "1.2 MB", icon: "shield", color: T.emerald },
    { name: "Ration Card", status: "verified", expiry: "31 Mar 2027", size: "0.9 MB", icon: "file", color: T.sky },
    { name: "Income Certificate", status: "pending", expiry: "15 Jun 2026", size: "0.8 MB", icon: "file", color: T.saffron },
    { name: "Caste Certificate", status: "missing", expiry: "—", size: "—", icon: "file", color: T.crimson },
    { name: "Bank Passbook", status: "verified", expiry: "—", size: "2.1 MB", icon: "file", color: "#7C3AED" },
    { name: "Land Record", status: "missing", expiry: "—", size: "—", icon: "file", color: T.slate },
  ];

  return (
    <div className="fadeIn">
      <div className="card" style={{ padding: "18px 22px", marginBottom: 20, display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: `${T.sky}12`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name="shield" size={20} color={T.sky} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 14 }}>DigiLocker Integration Active</div>
          <div style={{ fontSize: 12, color: T.slate, marginTop: 2 }}>Auto-fetch documents from your DigiLocker account. All files encrypted at rest (AES-256).</div>
        </div>
        <button className="btn btn-emerald btn-sm">Sync DigiLocker</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 16 }}>
        {docs.map((d, i) => (
          <div key={i} className="card" style={{ padding: "18px 20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: `${d.color}15`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name={d.icon} size={17} color={d.color} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 13, color: T.navy }}>{d.name}</div>
                <div style={{ fontSize: 11, color: T.slate }}>{d.size !== "—" ? d.size : "Not uploaded"}</div>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <StatusBadge status={d.status} />
              {d.expiry !== "—" && <span style={{ fontSize: 11, color: T.slate }}>Exp: {d.expiry}</span>}
            </div>
            {d.status === "missing" ? (
              <button className="btn btn-primary btn-sm" style={{ width: "100%", justifyContent: "center" }}>
                <Icon name="plus" size={12} color="#fff" /> Upload
              </button>
            ) : (
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn btn-ghost btn-sm" style={{ flex: 1, justifyContent: "center" }}><Icon name="eye" size={12} color={T.navy} /> View</button>
                <button className="btn btn-ghost btn-sm" style={{ flex: 1, justifyContent: "center" }}><Icon name="download" size={12} color={T.navy} /> Save</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── BENEFITS ANALYTICS ────────────────────────────────────────────────────────
const BenefitsAnalytics = () => (
  <div className="fadeIn">
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 14, marginBottom: 24 }}>
      {[["₹13,600","Total Received",T.emerald],["₹5 Lakh","Insurance Cover",T.sky],["3","Active Schemes",T.saffron],["2","Pending Disbursal","#7C3AED"]].map(([v,l,c]) => (
        <div key={l} className="stat-card" style={{ "--accent": c }}>
          <div className="font-display" style={{ fontSize: 22, fontWeight: 800, color: T.navy }}>{v}</div>
          <div style={{ fontSize: 12, color: T.slate, marginTop: 3 }}>{l}</div>
        </div>
      ))}
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
      <div className="card" style={{ padding: "20px 24px" }}>
        <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Monthly Benefit Timeline</div>
        <BarChart data={[
          { label:"Oct", pct:20, color:T.sky }, { label:"Nov", pct:40, color:T.sky },
          { label:"Dec", pct:35, color:T.saffron }, { label:"Jan", pct:70, color:T.saffron },
          { label:"Feb", pct:90, color:T.emerald }, { label:"Mar", pct:60, color:T.emerald },
        ]} />
        <div style={{ fontSize: 12, color: T.slate, marginTop: 8, textAlign: "center" }}>FY 2025–26 · ₹ in thousands</div>
      </div>

      <div className="card" style={{ padding: "20px 24px" }}>
        <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Benefit by Type</div>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
          <Donut segments={[{ pct: 44, color: T.emerald },{ pct: 36, color: T.sky },{ pct: 20, color: T.saffron }]} size={110} />
        </div>
        {[["Direct Cash Transfer",44,T.emerald,"₹6,000"],["Insurance Cover",36,T.sky,"₹5 Lakh"],["Subsidy/In-kind",20,T.saffron,"₹1,600"]].map(([l,p,c,v]) => (
          <div key={l} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: 2, background: c }} />
            <span style={{ fontSize: 12, flex: 1, color: T.navy }}>{l}</span>
            <span style={{ fontSize: 12, fontWeight: 700, color: c }}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// ─── ADMIN HEATMAP PAGE ────────────────────────────────────────────────────────
const AdminHeatmapPage = () => (
  <div className="fadeIn">
    <div className="card" style={{ padding: "20px 24px", marginBottom: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <div className="font-display" style={{ fontWeight: 700, fontSize: 16 }}>India — Beneficiary Coverage</div>
          <div style={{ fontSize: 13, color: T.slate }}>State-level scheme uptake across the country</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <select className="select"><option>All Schemes</option>{SCHEMES.map(s => <option key={s.id}>{s.name}</option>)}</select>
          <button className="btn btn-ghost btn-sm"><Icon name="download" size={13} color={T.navy} /> Export</button>
        </div>
      </div>
      <HeatMap />
    </div>

    <div className="card" style={{ padding: "20px 24px" }}>
      <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Demographic Breakdown</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 20 }}>
        {[
          { title: "By Gender", data: [["Female",58,T.sky],["Male",40,T.emerald],["Other",2,T.slate]] },
          { title: "By Category", data: [["OBC",42,T.saffron],["SC",28,T.sky],["ST",16,T.emerald],["General",14,T.slate]] },
          { title: "By Income Bracket", data: [["BPL",55,T.emerald],["₹1–3L",30,T.sky],["₹3–5L",15,T.saffron]] },
        ].map(({ title, data }) => (
          <div key={title}>
            <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 12, color: T.navy }}>{title}</div>
            {data.map(([l, p, c]) => (
              <div key={l} style={{ marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 12, color: T.navy }}>{l}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: c }}>{p}%</span>
                </div>
                <div className="progress-track" style={{ height: 6 }}>
                  <div className="progress-fill" style={{ width: `${p}%`, background: c }} />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  </div>
);

// ─── ALERTS PAGE ───────────────────────────────────────────────────────────────
const AdminAlerts = () => {
  const alerts = [
    { level: "critical", title: "PM Awas Yojana API Timeout", detail: "State portal API unresponsive for 23 min. 412 applications affected.", time: "8 min ago" },
    { level: "warning", title: "Sudden Drop in NSP Applications", detail: "Applications down 68% vs. last week in WB and Odisha.", time: "2h ago" },
    { level: "info", title: "Batch Eligibility Re-computation Queued", detail: "PM-KISAN rule update triggered re-evaluation for 2.1M profiles.", time: "4h ago" },
    { level: "info", title: "DigiLocker Sync Rate Low in Jharkhand", detail: "Only 12% sync success rate. Possible network issue at CSC level.", time: "6h ago" },
  ];
  const colors = { critical: T.crimson, warning: T.saffron, info: T.sky };
  const bgs    = { critical: "#FEE2E2", warning: "#FFF7ED", info: "#EFF6FF" };

  return (
    <div className="fadeIn">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 24 }}>
        {[["1","Critical",T.crimson],["1","Warning",T.saffron],["2","Informational",T.sky]].map(([n,l,c]) => (
          <div key={l} className="stat-card" style={{ "--accent": c }}>
            <div className="font-display" style={{ fontSize: 28, fontWeight: 800, color: c }}>{n}</div>
            <div style={{ fontSize: 12, color: T.slate }}>{l}</div>
          </div>
        ))}
      </div>
      {alerts.map((a, i) => (
        <div key={i} style={{ background: bgs[a.level], border: `1.5px solid ${colors[a.level]}30`, borderLeft: `4px solid ${colors[a.level]}`, borderRadius: 12, padding: "16px 20px", marginBottom: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, color: T.navy }}>{a.title}</div>
              <div style={{ fontSize: 13, color: T.slate, marginTop: 4 }}>{a.detail}</div>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexShrink: 0 }}>
              <span style={{ fontSize: 11, color: T.slate }}>{a.time}</span>
              <span className="badge" style={{ background: `${colors[a.level]}15`, color: colors[a.level] }}>{a.level}</span>
              <button className="btn btn-ghost btn-sm">Resolve</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// ROOT APP
// ═══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [screen, setScreen] = useState("landing"); // "landing" | "app"
  const [role, setRole] = useState("citizen");
  const [active, setActive] = useState("dashboard");
  const [notifOpen, setNotifOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [lang, setLang] = useState("English");

  const handleLogin = (r) => {
    setRole(r);
    setActive(r === "admin" ? "admin-dash" : "dashboard");
    setScreen("app");
    setSidebarOpen(true);
  };

  const renderPage = () => {
    switch (active) {
      case "dashboard":     return <CitizenDashboard />;
      case "schemes":       return <SchemeDiscovery />;
      case "applications":  return <ApplicationTracker />;
      case "profile":       return <ProfilePage />;
      case "documents":     return <DocumentVault />;
      case "analytics":     return <BenefitsAnalytics />;
      case "admin-dash":    return <AdminDashboard />;
      case "admin-schemes": return <AdminSchemes />;
      case "admin-users":   return <AdminDashboard />;
      case "admin-heatmap": return <AdminHeatmapPage />;
      case "admin-alerts":  return <AdminAlerts />;
      case "admin-reports": return <AdminDashboard />;
      default:              return <CitizenDashboard />;
    }
  };

  if (screen === "landing") {
    return (
      <>
        <style>{css}</style>
        <LandingPage onLogin={handleLogin} />
      </>
    );
  }

  return (
    <>
      <style>{css}</style>
      <div style={{ display: "flex", minHeight: "100vh", background: T.chalk }}>
        <Sidebar active={active} setActive={setActive} role={role} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <div style={{ flex: 1, marginLeft: sidebarOpen ? 240 : 0, transition: "margin-left .25s", minWidth: 0 }}>
          <TopBar activePage={active} role={role} notifOpen={notifOpen} setNotifOpen={setNotifOpen} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} lang={lang} setLang={setLang} />
          <main style={{ padding: "80px 28px 36px", maxWidth: 1200, margin: "0 auto" }}>
            {renderPage()}
          </main>

          {/* Role switcher FAB */}
          <div style={{ position: "fixed", bottom: 24, right: 24, display: "flex", gap: 8 }}>
            <button className="btn btn-primary btn-sm" onClick={() => handleLogin(role === "admin" ? "citizen" : "admin")}
              style={{ boxShadow: "0 4px 16px rgba(232,130,12,.4)", borderRadius: 12 }}>
              Switch to {role === "admin" ? "Citizen" : "Admin"} View
            </button>
            <button className="btn btn-ghost btn-sm" onClick={() => setScreen("landing")}
              style={{ background: "#fff", borderRadius: 12 }}>
              ← Landing
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
