import { useState, useEffect, useRef } from "react";

// ─── FONTS ────────────────────────────────────────────────────────
const FontLoader = () => {
  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&family=DM+Sans:wght@300;400;500;600&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);
  return null;
};

// ─── STORAGE HELPERS (localStorage) ─────────────────────────────
const store = {
  get: (key) => {
    try { const v = localStorage.getItem(key); return v ? { value: v } : null; } catch { return null; }
  },
  set: (key, value) => {
    try { localStorage.setItem(key, value); } catch {}
  },
};

// ─── CONSTANTS ───────────────────────────────────────────────────
const C = {
  bg: "#06060f",
  surf: "#0c0c1e",
  surf2: "#111128",
  surf3: "#181835",
  border: "#1e1e40",
  borderLight: "#2a2a55",
  gold: "#c9a84c",
  goldLight: "#e8c97a",
  goldDim: "#8a6e2e",
  blue: "#4a7fd4",
  green: "#2ea87a",
  red: "#c94a4a",
  amber: "#d4834a",
  text: "#ece8d8",
  textSub: "#8a8890",
  textMuted: "#3e3e60",
};

const PHASES = [
  { id: 1, name: "FOUNDATION", short: "Phase I", days: [1, 30], color: "#2ea87a",
    topics: ["Bond Math & YTM", "Duration & Convexity", "Credit Spreads", "3-Statement Accounting", "DCF Build", "Trading Comps"] },
  { id: 2, name: "PRESSURE TEST", short: "Phase II", days: [31, 60], color: "#c9a84c",
    topics: ["Credit Analysis", "LBO Mechanics", "M&A Structuring", "Speed Drills", "Inversion Method", "Mock Interviews"] },
  { id: 3, name: "MASTERY", short: "Phase III", days: [61, 90], color: "#4a7fd4",
    topics: ["Cross-Domain Synthesis", "Nigeria/MENA Deep Dive", "Behavioral Prep", "Deal Fluency", "Narrative Construction", "Application Sprint"] },
];

const SCHEDULE = [
  { id: "anki",   emoji: "◈", label: "Anki Reviews",          time: "07:15",   duration: 20, desc: "Spaced repetition before anything else. Non-negotiable." },
  { id: "block1", emoji: "◉", label: "Deep Study Block 1",    time: "07:45",   duration: 75, desc: "Primary technical topic. Full active recall after." },
  { id: "block2", emoji: "◎", label: "Deep Study Block 2",    time: "09:30",   duration: 60, desc: "Different topic (interleaving). Feynman test out loud." },
  { id: "deals",  emoji: "◆", label: "Deal Tracking + Feynman", time: "Evening", duration: 45, desc: "Track 3 live transactions. Write one-para analysis." },
  { id: "recall", emoji: "◇", label: "Pre-Sleep Mental Recall", time: "Night",   duration: 10, desc: "Top 3 learnings. No screens. Primes consolidation." },
];

const WEEK_TOPICS = [
  "Bond Pricing & YTM Mechanics","Duration, Convexity & Sensitivity","Credit Spreads & Rating Frameworks",
  "3-Statement Accounting from Scratch","DCF Construction & WACC","Trading Comps & Multiples",
  "Precedent Transactions","Credit Analysis Deep Dive","LBO Fundamentals",
  "M&A Deal Process & Structuring","Speed Drills & Inversion Method","Mock Interview #1",
  "Nigeria Eurobond Market","MENA Capital Markets & SWFs","Deal Case Study #1",
  "Mock Interview #2","Cross-Domain Synthesis","Behavioral STAR Framework",
  "Deal Case Study #2","Narrative Construction","Mock Interview #3",
  "Live Deal Tracking Sprint","IM & Pitchbook Deep Dive","Technical Drill Circuit",
  "Nigeria/AfCFTA Deep Dive","Mock Interview #4 — Full Loop","CV & Cover Letter Final Pass",
  "Network Outreach Sprint","Application Submissions","90-Day Review & Lock In",
];

const CARDS = [
  { id:"bm1", cat:"Bond Math", diff:"medium",
    front:"Bond: face $100, coupon 8%, 5yr maturity, YTM 10%. Premium or discount? Approximate price?",
    back:"DISCOUNT — YTM (10%) > Coupon (8%) → price below par ≈ $92.42\n\nRule: YTM > Coupon = Discount | YTM < Coupon = Premium\n\nIntuition: Investors demand more return than the coupon pays → they pay less upfront to compensate. Price and yield move inversely." },
  { id:"bm2", cat:"Bond Math", diff:"medium",
    front:"What is Modified Duration? Bond has duration 6. YTM rises 50bps. Price impact?",
    back:"Modified Duration = Macaulay Duration / (1 + YTM)\nMeasures % price change per 1% yield change.\n\nDuration 6 + 50bps rise → Price falls ~3%\nFormula: ΔP/P ≈ −Duration × Δy\n\nDCM angle: Higher duration bonds carry more rate risk → demand wider spreads in volatile rate environments. Critical for portfolio duration management." },
  { id:"bm3", cat:"Bond Math", diff:"hard",
    front:"What is convexity? Why does it matter for DCM structuring?",
    back:"Convexity = curvature of price-yield relationship. Duration assumes linear — convexity corrects for the curve.\n\nPositive convexity: Price rises MORE when yields fall than it falls when yields rise. Asymmetric benefit for investors.\n\nNegative convexity: Callable bonds — issuer calls when rates fall, capping price upside. Investors demand higher yield to compensate.\n\nDCM: Callable vs non-callable bond pricing is a structuring decision. Call premium compensates investors for negative convexity." },
  { id:"bm4", cat:"Bond Math", diff:"easy",
    front:"Nigeria issued a Eurobond at T+450bps. UST 10yr = 4.5%. Coupon? What does the spread signal?",
    back:"Coupon ≈ 4.5% + 4.5% = 9.0%\n\n450bps spread signals:\n• Sub-IG sovereign credit risk\n• FX/political risk premium\n• Illiquidity premium (smaller EM investor base)\n• Oil revenue dependency risk\n\nContext: IG corporate spreads ~100–150bps. Nigeria paying 3× IG = significant risk premium. Compare to Kenya (~400bps), Ghana (when market access existed ~600bps+)." },
  { id:"bm5", cat:"Bond Math", diff:"medium",
    front:"What is the difference between nominal yield, current yield, and YTM?",
    back:"Nominal (Coupon) Yield = Annual coupon / Face value\nCurrent Yield = Annual coupon / Current market price\nYTM = Total return if held to maturity (includes price appreciation/depreciation + reinvested coupons)\n\nYTM is the most comprehensive and what markets use for apples-to-apples comparison.\n\nExample: Bond at $95, face $100, coupon 8%: Nominal = 8%, Current = 8.4%, YTM > 8.4% (includes pull-to-par)." },
  { id:"ca1", cat:"Credit Analysis", diff:"medium",
    front:"What is DSCR? Calculate: EBITDA $50m, Interest $10m, Principal $8m. Healthy?",
    back:"DSCR = Operating Cash Flow / Total Debt Service ≈ EBITDA / (Interest + Principal)\n= $50m / ($10m + $8m) = 2.78× ✓ HEALTHY\n\nThresholds:\n>1.5× = Acceptable for most lenders\n1.0–1.5× = Watch list, covenant risk\n<1.0× = Cannot service from operations = distress\n\nLenders covenant at 1.2–1.5× minimum. Cross below → technical default → acceleration risk." },
  { id:"ca2", cat:"Credit Analysis", diff:"hard",
    front:"Key bond covenants: types and consequences of breach?",
    back:"Financial covenants: Max Net Debt/EBITDA, Min ICR, Min DSCR\nNegative covenants: Restrict additional debt, asset sales, dividends, M&A\nPositive covenants: Maintain insurance, provide financial statements, notify material events\n\nOn breach: Technical default → acceleration clause → entire principal due immediately. Often triggers cross-default on all other facilities.\n\nDCM angle: Covenant package is a major negotiation between issuer (looser) and investor (tighter). Covenant-lite deals common in HY bull markets." },
  { id:"ca3", cat:"Credit Analysis", diff:"medium",
    front:"IG vs HY definitions. Nigeria sovereign rating and implication?",
    back:"Investment Grade: BBB−/Baa3 and above → lower yields, broad institutional investor base\nHigh Yield: BB+/Ba1 and below → higher yields, specialized investor base\n\nNigeria sovereign: B−/Caa1 range (sub-IG, speculative grade)\nAccess Bank: B/B range | Dangote: B+/B1 range\n\nSovereign ceiling: Nigerian corporates typically cannot be rated above the sovereign → constrains their pricing. Even excellent companies pay elevated premiums in sub-IG sovereign environments." },
  { id:"va1", cat:"Valuation", diff:"medium",
    front:"Walk me through a DCF in 60 seconds.",
    back:"1. Project FCF (5–10yr): EBIT(1−t) + D&A − CapEx − ΔNWC\n2. Terminal Value: FCF×(1+g)/(WACC−g) OR Exit Multiple × EBITDA\n3. WACC: Ke×E/(D+E) + Kd(1−t)×D/(D+E)\n4. Discount all cash flows back to today at WACC\n5. EV = PV(FCFs) + PV(Terminal Value)\n6. Equity Value = EV − Net Debt + Cash\n\n⚠ 65–75% of DCF value typically sits in Terminal Value. Your growth and WACC assumptions drive the output. Always run sensitivity analysis on g and WACC." },
  { id:"va2", cat:"Valuation", diff:"medium",
    front:"EV vs Equity Value. Which do buyers pay? Example.",
    back:"EV = Equity Value + Net Debt + Minority Interest + Preferred\nSimplified: EV = Market Cap + Debt − Cash\n\nBuyers pay EV — they acquire the whole business including its debt obligations.\nSellers receive Equity Value (after debt repaid at closing).\n\nExample: $100m EV deal with $30m net debt → equity holders receive $70m.\n\nUse EV multiples (EV/EBITDA, EV/Revenue) for operational comparison across capital structures. Use equity multiples (P/E, P/B) for equity investor analysis." },
  { id:"va3", cat:"Valuation", diff:"hard",
    front:"WACC calc: Rf=4%, ERP=5%, β=1.2, Equity $60m, Debt $40m, Kd=8%, Tax=30%.",
    back:"Ke = Rf + β × ERP = 4% + 1.2 × 5% = 10%\n\nWeights: E/(D+E) = 60% | D/(D+E) = 40%\nAfter-tax Kd = 8% × (1−0.30) = 5.6%\n\nWACC = 60% × 10% + 40% × 5.6% = 6.0% + 2.24% = 8.24%\n\nSanity check: WACC must sit between after-tax Kd (5.6%) and Ke (10%). 8.24% ✓\n\nCommon mistake: Using pre-tax cost of debt. Always tax-adjust." },
  { id:"va4", cat:"Valuation", diff:"medium",
    front:"Trading comps vs precedent transactions — which gives higher value and why?",
    back:"Precedents > Trading Comps — always.\n\nPrecedents include a control premium (20–30% typically) paid by acquirers for majority control and expected synergies.\n\nWhen to use:\n• Sell-side M&A: Lead with precedents (higher, supports deal price to seller)\n• IPO pricing: Trading comps (no control premium — minority offering)\n• Fairness opinion: Both required\n\nAfrica/MENA: Thin transaction history makes precedents harder to source. May need to look at comparable transactions from similar EM markets." },
  { id:"lb1", cat:"LBO", diff:"medium",
    front:"5 characteristics of an ideal LBO candidate.",
    back:"1. Stable, predictable cash flows → reliable debt service\n2. Low existing leverage → room to stack debt\n3. Strong asset base → collateral for lenders\n4. Clear exit pathway → strategic buyer, IPO, secondary PE\n5. Operational improvement opportunity → margin expansion, cost reduction\n\nBonus: Non-cyclical sector, strong market position, limited CapEx requirements.\n\nAfrica lens: Infrastructure, consumer staples, telecoms, healthcare fit. Banks less ideal (regulatory capital requirements complicate leverage ratios)." },
  { id:"lb2", cat:"LBO", diff:"medium",
    front:"3 primary drivers of PE returns in an LBO. Which is most vs least durable?",
    back:"1. EBITDA Growth — Revenue growth + margin expansion → MOST DURABLE\n2. Multiple Expansion — Buy at 8×, sell at 10× → LEAST RELIABLE (market-dependent)\n3. Debt Paydown — As debt amortizes, equity value grows\n\nIllustration: 2.5× MOIC over 5 years ≈ 20% IRR target\n\nTop PE firms build theses around EBITDA growth. Multiple expansion is a bonus, not a strategy. Interviewers probe this distinction heavily — most candidates get it wrong by overweighting multiple expansion." },
  { id:"dc1", cat:"DCM", diff:"medium",
    front:"Walk through the DCM deal process. What does the Associate own?",
    back:"1. Origination → Mandate letter\n2. IM / Offering memorandum drafting\n3. Rating agency process (if rated)\n4. Investor roadshow (1–2 weeks)\n5. Book build → Pricing (IPT → Guidance → Final)\n6. Allocation → Settlement (T+2 to T+5)\n\nAssociate owns:\n• IM drafting (key sections + financial analysis)\n• Valuation model maintenance\n• Roadshow deck + management Q&A prep\n• Book updates and investor communication\n• Closing checklist and conditions precedent management\n\nRule: Never surprise your MD. Book status updates every 2hrs during execution." },
  { id:"dc2", cat:"DCM", diff:"hard",
    front:"Reg S vs Rule 144A. Which structure does Nigeria use for Eurobonds and why?",
    back:"Reg S: Offered outside US to non-US persons. Faster, less disclosure, lower cost.\n144A: Offered to US Qualified Institutional Buyers (QIBs). More disclosure but deep US institutional capital.\n144A/Reg S combined: Broadest reach — used by most EM sovereigns.\n\nNigeria uses 144A/Reg S: Maximizes bookbuilding with both US and international investors → larger, higher quality book → enables tighter pricing (better for issuer).\n\nPractical: 144A/Reg S books on quality deals are 3–5× oversubscribed. Oversubscription = pricing power to compress spread." },
  { id:"ng1", cat:"Nigeria/MENA", diff:"medium",
    front:"Nigeria FX policy change 2023: what happened and capital markets impact?",
    back:"June 2023: CBN unified FX windows → Naira floated freely\n₦460/$ → ₦1,500/$+ (70%+ devaluation in months)\n\nCapital markets impact:\n• Eurobond spreads widened initially (fiscal uncertainty)\n• Domestic bond yields spiked (FX pass-through → inflation → CBN hiked rates)\n• FPI cautiously returned after years of exit\n• Banks with USD assets: FX revaluation gains (Zenith, GTCO reported massive profits)\n• Real sector with USD debt: balance sheet stress\n\nUse this as a live EM sovereign FX reform case study in interviews." },
  { id:"ng2", cat:"Nigeria/MENA", diff:"hard",
    front:"What is AfCFTA? Implications for Nigerian/pan-African capital markets?",
    back:"AfCFTA = African Continental Free Trade Area. 54-nation free trade zone. World's largest by member count. Effective 2021.\n\nCapital markets implications:\n1. M&A: Pan-African expansion strategies → cross-border deal mandates\n2. DCM: Infrastructure financing gaps → project bonds, green bonds\n3. ECM: Regional growth capex → equity fundraising activity\n4. Banking: Financial services liberalization → sector consolidation\n\nStandard Bank angle: 20+ country footprint = natural AfCFTA beneficiary. Mentioning this in interviews shows you understand their business model, not just generic banking." },
  { id:"ng3", cat:"Nigeria/MENA", diff:"medium",
    front:"Name 3 GCC SWFs, AUM, and how they drive MENA deal flow.",
    back:"1. ADIA (Abu Dhabi) ~$700bn+ — Diversified global; passive + active strategies\n2. PIF (Saudi Arabia) ~$700bn — Vision 2030 domestic + global strategic investments\n3. QIA (Qatar) ~$450bn — Global diversification, trophy assets, PE co-investments\n\nHow they drive deal flow:\n• Anchor investor in regional IPOs and bond offerings → dramatically tightens pricing\n• Direct PE-style strategic investments in key sectors\n• Co-investment alongside global sponsors → stamp of approval for deals\n\nFor origination: SWF relationship coverage is top priority for senior bankers. Their participation transforms book quality." },
  { id:"ma1", cat:"M&A", diff:"medium",
    front:"Strategic vs financial buyer. Valuation difference and why?",
    back:"Strategic Buyer: Corporate acquirer seeking synergies (revenue + cost). Can justify higher multiples because synergies increase combined entity value.\n\nFinancial Buyer (PE): No operational synergies. Returns via operations + leverage + exit multiple. Constrained by debt service requirements.\n\nValuation: Strategics typically pay 15–30% more than PE.\n\nAfrica lens: Limited strategic buyer universe → PE often sets the price floor. SWFs increasingly act as strategic-financial hybrids (typically highest valuations). Sell-side processes designed to create strategic competition." },
  { id:"ma2", cat:"M&A", diff:"medium",
    front:"What is accretion/dilution analysis? When is an M&A deal accretive?",
    back:"Measures impact of the acquisition on acquirer's EPS post-deal.\n\nAccretive: Target's earnings yield (E/P) > acquirer's cost of financing\nDilutive: Cost of financing > target's earnings yield\n\nExample: Pay 15× P/E using equity at 20× P/E → dilutive (paying more per $ of earnings than your equity is worth)\n\nCash deals: No EPS dilution from share issuance, but consume balance sheet\nStock deals: Relative P/E ratios determine the math\n\nKey nuance: Can be EPS accretive but still value-destructive if overpaying for overestimated synergies." },
  { id:"fi1", cat:"Modeling", diff:"hard",
    front:"D&A increases by $10m. Walk through full 3-statement impact.",
    back:"Income Statement:\n• EBIT −$10m | EBT −$10m | Tax −$4m (40%) | Net Income −$6m\n\nCash Flow Statement:\n• Net Income −$6m | Add back D&A +$10m | Net CFO: +$4m\n(Cash actually improves — tax shield effect!)\n\nBalance Sheet:\n• PP&E −$10m (accumulated depreciation up)\n• Cash +$4m (tax savings)\n• Retained Earnings −$6m\n• Check: Assets net −$6m = Equity −$6m ✓\n\nThis is the classic interview question. Practice until it takes <30 seconds." },
  { id:"fi2", cat:"Modeling", diff:"medium",
    front:"Calculate FCF: EBITDA $100m, D&A $20m, Tax 30%, CapEx $15m, NWC increase $5m.",
    back:"FCF = EBIT(1−t) + D&A − CapEx − ΔNWC\n\nEBIT = 100 − 20 = $80m\nEBIT(1−t) = 80 × 0.70 = $56m\n+D&A: +$20m\n−CapEx: −$15m\n−ΔNWC: −$5m (increase = cash outflow)\n\nFCF = $56m\n\nKey: NWC increase means building working capital → cash tied up → outflow.\nNWC decrease → cash inflow (releasing working capital).\n\nThis FCF is available to ALL capital providers before debt service." },
  { id:"ec1", cat:"ECM", diff:"medium",
    front:"What is a greenshoe option? Mechanics and who benefits?",
    back:"Greenshoe (overallotment): Allows underwriters to sell 15% MORE shares than originally planned at IPO.\n\nMechanics:\n• If stock rises post-IPO: Exercise greenshoe → buy shares from issuer at offer price, cover short position\n• If stock falls: Buy shares in open market below offer price → stabilize stock + cover short + earn spread\n\nBenefits:\n• Issuer: Price stabilization protects IPO reputation and future access\n• Underwriter: Profit on spread + additional fee income\n• Investors: Reduced post-IPO volatility\n\nKey: One-way option — underwriters only BUY to stabilize, never sell to push price lower." },
  { id:"be1", cat:"Behavioral", diff:"easy",
    front:"STAR Framework. Structure a 90-second 'working under pressure' answer.",
    back:"S — Situation: Brief context. Stakes. Timeline. (15 seconds)\nT — Task: YOUR specific accountability. What were YOU responsible for? (10 seconds)\nA — Action: Specific steps. Use 'I' not 'we'. Quantify everything possible. (40 seconds)\nR — Result: Measurable outcome. What changed? (15 seconds) + Forward-looking close (10 seconds)\n\nFinance pro tip: Use 'I' not 'we' — interviewers hire individuals.\nEnd with: 'This taught me X which I now apply by doing Y.'\nTime: Exactly 90 seconds. Practice with a timer until you hit it consistently." },
  { id:"be2", cat:"Behavioral", diff:"medium",
    front:"Why IB? Why this firm? 3-part answer structure.",
    back:"Part 1 — The Pull (genuine, specific): Reference a real deal type or market that interests you. Name a specific transaction.\n\nPart 2 — Your Evidence: What you've already done in this direction. Models built, CFA progress, deals tracked, courses completed. Show, don't tell.\n\nPart 3 — This Firm Specifically: Recent deal they advised. A banker you've spoken to. Their specific platform advantage in Africa/MENA.\n\nKiller line: 'I've been tracking [Firm]'s work on [specific deal] — the way they structured [specific element] is exactly the problem I want to work on.'\n\nAvoid: 'I love finance and want to learn' — every candidate says this." },
  { id:"be3", cat:"Behavioral", diff:"medium",
    front:"Stock pitch in 90 seconds. Structure and Nigeria/MENA example.",
    back:"Structure:\n1. Recommendation: 'I'd invest in X because...'\n2. Thesis (2–3 bullets): Key value drivers\n3. Valuation support: Current multiple vs. history/peers\n4. Catalyst: What unlocks value and when?\n5. Key risk: What could make you wrong?\n\nNigeria/MENA pitch — Nigerian Cement (Dangote, BUA):\n• Infrastructure deficit + AfCFTA-driven regional demand\n• NGN depreciation → export competitiveness\n• Trading at 40% discount to EM cement peers\n• Catalyst: FGN infrastructure spending ramp\n• Risk: FX volatility compressing USD-equivalent margins\n\nAlways have ONE polished pitch ready. Never improvise this question." },
  { id:"syn1", cat:"Synthesis", diff:"hard",
    front:"Rising rates: simultaneous impact on DCM, M&A, and PE. Walk through all three.",
    back:"DCM:\n• Bond prices fall → issuers face higher cost of capital\n• Deal volumes compress (issuers wait for rate relief)\n• Floating rate loans become more attractive vs fixed bonds\n\nM&A:\n• Higher WACC → lower DCF valuations → bid-ask spread widens\n• Financing costs rise → LBO math stressed\n• Strategic deals with strong synergies still close; financial deals slow sharply\n\nPE:\n• Expensive leverage → entry multiples compress\n• Portfolio companies with floating rate debt face NIM compression\n• Exits constrained (lower valuations + soft IPO market)\n\nThis cross-domain question separates top 1% from the rest." },
  { id:"syn2", cat:"Synthesis", diff:"hard",
    front:"CBN tightens rates. Second-order effects on Nigerian bank credit spreads AND equity valuations.",
    back:"Credit spreads:\n• Higher policy rate → banks' funding costs rise\n• NIM compressed if lending rates sticky → spread widening\n• Asset quality risk if tightening slows economy\n• Partial offset: FX stability from higher rates attracts capital inflows\n\nEquity valuations:\n• Higher risk-free rate → higher WACC across all sectors → lower DCF values\n• Bank-specific: NIM compression near-term → EPS estimates cut\n• Offset: FX stability reduces FX-loan impairment risk\n• T-bills become more attractive vs equities (risk-free rate up → equity risk premium re-prices)\n\nLive context: This played out 2022–2024 as CBN aggressively hiked post-Tinubu reform." },
  { id:"syn3", cat:"Synthesis", diff:"hard",
    front:"What makes a Eurobond roadshow successful? Who are the key decision-makers and what do they want?",
    back:"Success = oversubscribed book + tight spread + quality investor base\n\nKey decision-makers and what they want:\n\nReal Money (Asset Managers — BlackRock, Pimco, Ashmore):\n• Fundamental credit story, management credibility, ESG alignment\n• Comfortable spread vs. existing holdings and peers\n\nHedge Funds:\n• Technical value, relative value vs. secondary market\n• Short-term price appreciation potential\n\nSovereign Wealth Funds:\n• Long-term strategic relationship, anchor allocation, deal exclusivity\n• ESG credentials increasingly important\n\nAssociate role: Know the investor profiles before roadshow. Brief management on who matters most for anchor orders. Track IOIs in real time and keep MD updated." },
];

const CATS = ["All", ...new Set(CARDS.map(c => c.cat))];
const INTERVALS = { 1: 1, 2: 3, 3: 7, 4: 14 };

const getPhase  = (d) => d <= 30 ? PHASES[0] : d <= 60 ? PHASES[1] : PHASES[2];
const getWeekTopic = (d) => WEEK_TOPICS[Math.min(Math.ceil(d / 7) - 1, WEEK_TOPICS.length - 1)];
const fmt = (s) => `${Math.floor(s / 60).toString().padStart(2,"0")}:${(s % 60).toString().padStart(2,"0")}`;
const totalMin = SCHEDULE.reduce((a, t) => a + t.duration, 0);

// ─── STYLES ──────────────────────────────────────────────────────
const st = {
  app:  { background: C.bg, minHeight: "100vh", fontFamily: "'DM Sans', sans-serif", color: C.text, userSelect: "none" },
  header: { background: C.surf, borderBottom: `1px solid ${C.border}`, padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 10 },
  logo: { fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 700, color: C.gold, letterSpacing: "0.12em", textTransform: "uppercase" },
  tabs: { display: "flex", gap: 4, background: C.surf2, borderRadius: 8, padding: 4 },
  tab:  (active) => ({ padding: "7px 18px", borderRadius: 6, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "'JetBrains Mono', monospace", background: active ? C.gold : "transparent", color: active ? C.bg : C.textSub, transition: "all 0.2s" }),
  page: { padding: "24px", maxWidth: 1100, margin: "0 auto" },
  grid3:{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 20 },
  grid2:{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 },
  card: (opts={}) => ({ background: C.surf, border: `1px solid ${C.border}`, borderRadius: 12, padding: 20, ...opts }),
  label:{ fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: C.textSub, fontFamily: "'JetBrains Mono', monospace", marginBottom: 8, display: "block" },
  big:  (color=C.gold) => ({ fontFamily: "'Cormorant Garamond', serif", fontSize: 42, fontWeight: 700, color, lineHeight: 1 }),
  tag:  (color) => ({ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 10px", borderRadius: 20, background: color+"18", border: `1px solid ${color}40`, fontSize: 11, color, fontWeight: 700, letterSpacing: "0.1em", fontFamily: "'JetBrains Mono', monospace" }),
  dot:  (color) => ({ width: 7, height: 7, borderRadius: "50%", background: color }),
  btn:  (variant="primary", size="md") => ({ padding: size==="sm"?"6px 14px":"10px 20px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: size==="sm"?11:13, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", fontFamily: "'JetBrains Mono', monospace", background: variant==="primary"?C.gold:variant==="ghost"?"transparent":C.surf3, color: variant==="primary"?C.bg:variant==="ghost"?C.textSub:C.text, border: variant==="ghost"?`1px solid ${C.border}`:"none", transition: "all 0.15s" }),
  input:{ background: C.surf2, border: `1px solid ${C.border}`, borderRadius: 8, padding: "10px 14px", color: C.text, fontSize: 13, fontFamily: "'DM Sans', sans-serif", outline: "none", width: "100%", boxSizing: "border-box" },
  row:  (opts={}) => ({ display: "flex", alignItems: "center", ...opts }),
};

// ─── SHARED UI ───────────────────────────────────────────────────
const StatCard = ({ label, value, sub, color=C.gold }) => (
  <div style={st.card()}>
    <span style={st.label}>{label}</span>
    <div style={{ ...st.big(color), marginBottom: 4 }}>{value}</div>
    {sub && <div style={{ fontSize: 12, color: C.textSub }}>{sub}</div>}
  </div>
);

const ProgressBar = ({ value, max, color=C.gold, height=4 }) => (
  <div style={{ background: C.surf3, borderRadius: height, height, overflow: "hidden" }}>
    <div style={{ width: `${Math.min((value/max)*100,100)}%`, height: "100%", background: color, borderRadius: height, transition: "width 0.5s ease" }} />
  </div>
);

// ─── DASHBOARD ───────────────────────────────────────────────────
const Dashboard = ({ day, phase, tasksDone, onToggleTask, timer, timerActive, setTimerActive, setTimer, sessionCards, completedDays, onDayComplete }) => {
  const todayKey = (id) => `${day}_${id}`;
  const done = SCHEDULE.filter(t => tasksDone[todayKey(t.id)]).length;

  return (
    <div>
      <div style={st.grid3}>
        <StatCard label="Current Day" value={`Day ${day}`} sub={`of 90 — ${Math.round((day/90)*100)}% through`} />
        <StatCard label="Days Completed" value={completedDays.size} sub={`${90-completedDays.size} remaining`} color={C.green} />
        <StatCard label="Study Streak" value={`${completedDays.size}d`} sub="Keep the chain alive" color={C.blue} />
      </div>

      <div style={{ ...st.card(), marginBottom: 16, borderLeft: `3px solid ${phase.color}` }}>
        <div style={{ ...st.row({ justifyContent: "space-between", marginBottom: 12 }) }}>
          <span style={st.tag(phase.color)}><span style={st.dot(phase.color)} />{phase.short} — {phase.name}</span>
          <div style={{ fontSize: 12, color: C.textSub }}>Days {phase.days[0]}–{phase.days[1]}</div>
        </div>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 600, marginBottom: 6 }}>
          This Week: {getWeekTopic(day)}
        </div>
        <div style={{ fontSize: 13, color: C.textSub }}>
          Apply the Feynman Pressure Test tonight: explain this topic out loud — no notes, as if teaching a sharp 16-year-old.
        </div>
      </div>

      <div style={st.grid2}>
        <div style={st.card()}>
          <div style={{ ...st.row({ justifyContent: "space-between", marginBottom: 16 }) }}>
            <span style={st.label}>Today's Protocol</span>
            <span style={{ fontSize: 11, color: done===SCHEDULE.length?C.green:C.textSub, fontFamily: "'JetBrains Mono', monospace" }}>{done}/{SCHEDULE.length} done · {totalMin} min</span>
          </div>
          <ProgressBar value={done} max={SCHEDULE.length} color={done===SCHEDULE.length?C.green:C.gold} />
          <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 10 }}>
            {SCHEDULE.map(task => {
              const isDone = !!tasksDone[todayKey(task.id)];
              return (
                <div key={task.id} onClick={() => onToggleTask(task.id)} style={{ ...st.row({ gap: 12, padding: "10px 12px", borderRadius: 8, cursor: "pointer", background: isDone?C.green+"12":C.surf2, border: `1px solid ${isDone?C.green+"40":C.border}`, transition: "all 0.2s" }) }}>
                  <div style={{ width: 18, height: 18, borderRadius: 4, border: `2px solid ${isDone?C.green:C.borderLight}`, background: isDone?C.green:"transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 11, color: C.bg, fontWeight: 800 }}>{isDone?"✓":""}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ ...st.row({ justifyContent: "space-between" }) }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: isDone?C.textSub:C.text }}>{task.label}</span>
                      <span style={{ fontSize: 11, color: C.textMuted, fontFamily: "'JetBrains Mono', monospace" }}>{task.duration}m · {task.time}</span>
                    </div>
                    <div style={{ fontSize: 11, color: C.textSub, marginTop: 2 }}>{task.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
          {done===SCHEDULE.length && (
            <button onClick={onDayComplete} style={{ ...st.btn(), marginTop: 16, width: "100%", background: C.green, color: "#fff" }}>
              Mark Day {day} Complete →
            </button>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={st.card()}>
            <span style={st.label}>Study Timer</span>
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 52, fontWeight: 700, color: timerActive?C.gold:C.text, letterSpacing: "0.05em" }}>{fmt(timer)}</div>
              <div style={{ fontSize: 11, color: C.textSub, marginTop: 4 }}>{timerActive?"Focus. No distractions.":"Set your block and start."}</div>
            </div>
            <div style={{ display: "flex", gap: 8, marginBottom: 12, justifyContent: "center" }}>
              {[[20,"Anki"],[25,"Pomodoro"],[60,"Block 1"],[75,"Block 2"]].map(([min,label]) => (
                <button key={label} onClick={() => { setTimer(min*60); setTimerActive(false); }} style={st.btn("ghost","sm")}>{label}</button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setTimerActive(a=>!a)} style={{ ...st.btn(), flex: 1 }}>{timerActive?"⏸ Pause":"▶ Start"}</button>
              <button onClick={() => { setTimerActive(false); setTimer(1500); }} style={{ ...st.btn("ghost"), flexShrink: 0 }}>↺</button>
            </div>
          </div>
          <div style={st.card()}>
            <span style={st.label}>Session Stats</span>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[["Cards reviewed","today", sessionCards, C.gold],["Phase topics","available", phase.topics.length, C.blue],["Total time","budgeted", `${totalMin} min`, C.green]].map(([label,sub,val,color]) => (
                <div key={label} style={{ ...st.row({ justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${C.border}` }) }}>
                  <span style={{ fontSize: 13, color: C.textSub }}>{label}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color, fontFamily: "'JetBrains Mono', monospace" }}>{val}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ ...st.card({ borderColor: C.goldDim+"80" }) }}>
            <span style={st.label}>Mental Positioning</span>
            <div style={{ fontSize: 13, color: C.textSub, lineHeight: 1.7 }}>Stop preparing as a candidate. Start operating as a banker evaluating whether this firm is the right platform for your career.</div>
            <div style={{ marginTop: 10, fontSize: 11, color: C.goldDim, fontStyle: "italic" }}>— The identity shift that changes everything.</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── ROADMAP ─────────────────────────────────────────────────────
const Roadmap = ({ currentDay, completedDays, onSetDay }) => {
  const [hovered, setHovered] = useState(null);
  return (
    <div>
      <div style={{ ...st.card(), marginBottom: 20 }}>
        <div style={{ ...st.row({ justifyContent: "space-between", marginBottom: 12 }) }}>
          <span style={st.label}>90-Day Progress</span>
          <span style={{ fontSize: 12, color: C.gold, fontFamily: "'JetBrains Mono', monospace" }}>{completedDays.size} / 90 days</span>
        </div>
        <ProgressBar value={completedDays.size} max={90} height={8} />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 11, color: C.textMuted, fontFamily: "'JetBrains Mono', monospace" }}>
          <span>Day 1</span><span>{Math.round((completedDays.size/90)*100)}% complete</span><span>Day 90</span>
        </div>
      </div>
      <div style={{ display: "flex", gap: 16, marginBottom: 20 }}>
        {PHASES.map(ph => {
          const phDays = Array.from({length:ph.days[1]-ph.days[0]+1},(_,i)=>ph.days[0]+i);
          const phDone = phDays.filter(d=>completedDays.has(d)).length;
          return (
            <div key={ph.id} style={{ ...st.card({ flex:1, borderLeft:`3px solid ${ph.color}` }) }}>
              <span style={st.tag(ph.color)}>{ph.short}</span>
              <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:18, fontWeight:600, margin:"8px 0 4px" }}>{ph.name}</div>
              <div style={{ fontSize:12, color:C.textSub, marginBottom:10 }}>Days {ph.days[0]}–{ph.days[1]}</div>
              <ProgressBar value={phDone} max={30} color={ph.color} height={3} />
              <div style={{ fontSize:11, color:C.textMuted, marginTop:6, fontFamily:"'JetBrains Mono',monospace" }}>{phDone}/30 complete</div>
            </div>
          );
        })}
      </div>
      {PHASES.map(ph => (
        <div key={ph.id} style={{ ...st.card({ marginBottom:16 }) }}>
          <div style={{ ...st.row({ gap:12, marginBottom:16 }) }}>
            <span style={st.tag(ph.color)}>{ph.short} — {ph.name}</span>
            <span style={{ fontSize:12, color:C.textSub }}>Days {ph.days[0]}–{ph.days[1]}</span>
          </div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:16 }}>
            {ph.topics.map(t=>(
              <span key={t} style={{ padding:"3px 10px", borderRadius:20, background:ph.color+"15", border:`1px solid ${ph.color}30`, fontSize:11, color:ph.color }}>{t}</span>
            ))}
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(10,1fr)", gap:5 }}>
            {Array.from({length:30},(_,i)=>{
              const d = ph.days[0]+i;
              const isToday=d===currentDay, isDone=completedDays.has(d), isPast=d<currentDay&&!isDone, isHov=hovered===d;
              let bg=C.surf2, border=C.border, color=C.textMuted;
              if(isDone){bg=ph.color+"25";border=ph.color+"60";color=ph.color;}
              if(isToday){bg=C.gold+"20";border=C.gold;color=C.gold;}
              if(isPast&&!isDone){border=C.red+"40";color=C.red+"80";}
              if(isHov&&!isToday){border=ph.color;}
              return (
                <div key={d} onClick={()=>onSetDay(d)} onMouseEnter={()=>setHovered(d)} onMouseLeave={()=>setHovered(null)}
                  title={`Day ${d}: ${WEEK_TOPICS[Math.min(Math.ceil(d/7)-1,WEEK_TOPICS.length-1)]}`}
                  style={{ height:32, borderRadius:6, border:`1px solid ${border}`, background:bg, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", fontSize:11, fontWeight:isToday?800:600, color, fontFamily:"'JetBrains Mono',monospace", transition:"all 0.15s" }}>
                  {isDone?"✓":d}
                </div>
              );
            })}
          </div>
        </div>
      ))}
      {hovered&&(
        <div style={{ ...st.card({background:C.surf2,borderColor:C.borderLight}), fontSize:13 }}>
          <span style={{color:C.gold,fontWeight:700}}>Day {hovered}</span>
          <span style={{color:C.textSub}}> — {WEEK_TOPICS[Math.min(Math.ceil(hovered/7)-1,WEEK_TOPICS.length-1)]}</span>
          <span style={{color:C.textMuted}}> · {getPhase(hovered).name}</span>
        </div>
      )}
    </div>
  );
};

// ─── FLASHCARDS ──────────────────────────────────────────────────
const Flashcards = ({ cardStats, onRate, sessionCards }) => {
  const [filter, setFilter] = useState("All");
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [anim, setAnim] = useState(false);
  const cards = filter==="All"?CARDS:CARDS.filter(c=>c.cat===filter);
  const card = cards[idx%cards.length];
  const stats = cardStats[card.id];
  const totalReviewed = Object.values(cardStats).reduce((a,c)=>a+(c.reviews||0),0);
  const mastered = Object.values(cardStats).filter(c=>c.lastRating>=3).length;
  const diffColor = {easy:C.green,medium:C.gold,hard:C.red}[card.diff]||C.textSub;
  const handleRate = (r) => {
    setAnim(true); onRate(r,card.id);
    setTimeout(()=>{ setFlipped(false); setIdx(i=>i+1); setAnim(false); },200);
  };
  return (
    <div>
      <div style={st.grid3}>
        <StatCard label="Total Reviews" value={totalReviewed} sub="across all cards" />
        <StatCard label="Session Reviews" value={sessionCards} sub="this session" color={C.blue} />
        <StatCard label="Rated Good+" value={mastered} sub={`of ${CARDS.length} cards`} color={C.green} />
      </div>
      <div style={{ ...st.row({ gap:8, marginBottom:20, flexWrap:"wrap" }) }}>
        {CATS.map(cat=>(
          <button key={cat} onClick={()=>{ setFilter(cat); setIdx(0); setFlipped(false); }} style={st.btn(cat===filter?"primary":"ghost","sm")}>{cat}</button>
        ))}
      </div>
      <div style={{ perspective:1000, marginBottom:20 }}>
        <div onClick={()=>setFlipped(f=>!f)} style={{ position:"relative", minHeight:280, cursor:"pointer", transformStyle:"preserve-3d", transition:"transform 0.45s ease", transform:flipped?"rotateY(180deg)":"rotateY(0deg)", opacity:anim?0.3:1 }}>
          <div style={{ position:"absolute", width:"100%", backfaceVisibility:"hidden", WebkitBackfaceVisibility:"hidden" }}>
            <div style={{ ...st.card({ minHeight:280, display:"flex", flexDirection:"column", justifyContent:"space-between", borderColor:C.borderLight }) }}>
              <div style={{ ...st.row({ justifyContent:"space-between", marginBottom:20 }) }}>
                <span style={st.tag(diffColor)}>{card.diff}</span>
                <span style={st.tag(C.blue)}>{card.cat}</span>
              </div>
              <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:24, fontWeight:600, lineHeight:1.5, flex:1, display:"flex", alignItems:"center" }}>{card.front}</div>
              <div style={{ fontSize:12, color:C.textMuted, textAlign:"center", marginTop:20 }}>Click to reveal answer</div>
            </div>
          </div>
          <div style={{ position:"absolute", width:"100%", backfaceVisibility:"hidden", WebkitBackfaceVisibility:"hidden", transform:"rotateY(180deg)" }}>
            <div style={{ ...st.card({ minHeight:280, display:"flex", flexDirection:"column", borderColor:C.goldDim, background:C.surf2 }) }}>
              <div style={{ ...st.row({ justifyContent:"space-between", marginBottom:16 }) }}>
                <span style={st.tag(C.gold)}>Answer</span>
                <span style={{ fontSize:11, color:C.textMuted, fontFamily:"'JetBrains Mono',monospace" }}>{stats?`${stats.reviews} reviews`:"First review"}</span>
              </div>
              <div style={{ fontSize:13, lineHeight:1.8, flex:1, whiteSpace:"pre-line", color:C.text }}>{card.back}</div>
            </div>
          </div>
        </div>
      </div>
      {flipped?(
        <div style={{ display:"flex", gap:12 }}>
          {[{r:1,label:"Again",sub:"+1d",color:C.red},{r:2,label:"Hard",sub:"+3d",color:C.amber},{r:3,label:"Good",sub:"+7d",color:C.blue},{r:4,label:"Easy",sub:"+14d",color:C.green}].map(({r,label,sub,color})=>(
            <button key={r} onClick={()=>handleRate(r)} style={{ flex:1, padding:"14px", borderRadius:10, border:`2px solid ${color}40`, background:color+"12", cursor:"pointer", color, fontFamily:"'JetBrains Mono',monospace", transition:"all 0.15s" }}>
              <div style={{ fontSize:13, fontWeight:700 }}>{label}</div>
              <div style={{ fontSize:10, marginTop:2, opacity:0.7 }}>{sub}</div>
            </button>
          ))}
        </div>
      ):(
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <button onClick={()=>{ setIdx(i=>(i-1+cards.length)%cards.length); setFlipped(false); }} style={st.btn("ghost","sm")}>← Prev</button>
          <span style={{ fontSize:12, color:C.textMuted, fontFamily:"'JetBrains Mono',monospace" }}>{(idx%cards.length)+1} / {cards.length}</span>
          <button onClick={()=>{ setIdx(i=>i+1); setFlipped(false); }} style={st.btn("ghost","sm")}>Next →</button>
        </div>
      )}
    </div>
  );
};

// ─── DEAL LOG ────────────────────────────────────────────────────
const DealLog = ({ dealLog, onAddDeal }) => {
  const [form, setForm] = useState({ company:"", type:"M&A", size:"", geo:"", notes:"" });
  const [showForm, setShowForm] = useState(false);
  const TYPES = ["M&A","DCM — Bond","DCM — Loan","ECM — IPO","ECM — Follow-on","PE","Other"];
  return (
    <div>
      <div style={{ ...st.row({ justifyContent:"space-between", marginBottom:20 }) }}>
        <div>
          <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:26, fontWeight:600 }}>Deal Intelligence Log</div>
          <div style={{ fontSize:13, color:C.textSub, marginTop:4 }}>Track 3–5 live transactions per week. This is your unfair advantage.</div>
        </div>
        <button onClick={()=>setShowForm(s=>!s)} style={st.btn()}>+ Add Deal</button>
      </div>
      {showForm&&(
        <div style={{ ...st.card({ marginBottom:20, borderColor:C.goldDim }) }}>
          <span style={st.label}>New Transaction</span>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:12 }}>
            <div>
              <div style={{ fontSize:11, color:C.textSub, marginBottom:6 }}>Company / Issuer *</div>
              <input style={st.input} placeholder="e.g. Access Bank, FGN" value={form.company} onChange={e=>setForm(f=>({...f,company:e.target.value}))} />
            </div>
            <div>
              <div style={{ fontSize:11, color:C.textSub, marginBottom:6 }}>Deal Type</div>
              <select style={st.input} value={form.type} onChange={e=>setForm(f=>({...f,type:e.target.value}))}>
                {TYPES.map(t=><option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <div style={{ fontSize:11, color:C.textSub, marginBottom:6 }}>Deal Size / Spread</div>
              <input style={st.input} placeholder="e.g. $500m / T+420bps" value={form.size} onChange={e=>setForm(f=>({...f,size:e.target.value}))} />
            </div>
            <div>
              <div style={{ fontSize:11, color:C.textSub, marginBottom:6 }}>Geography / Sector</div>
              <input style={st.input} placeholder="e.g. Nigeria / Banking" value={form.geo} onChange={e=>setForm(f=>({...f,geo:e.target.value}))} />
            </div>
          </div>
          <div style={{ marginBottom:12 }}>
            <div style={{ fontSize:11, color:C.textSub, marginBottom:6 }}>Your Analysis</div>
            <textarea style={{ ...st.input, minHeight:80, resize:"vertical" }} placeholder="Why did this deal happen? How was it structured? What would you have done differently?" value={form.notes} onChange={e=>setForm(f=>({...f,notes:e.target.value}))} />
          </div>
          <div style={{ display:"flex", gap:10 }}>
            <button onClick={()=>{ if(!form.company.trim()) return; onAddDeal(form); setForm({company:"",type:"M&A",size:"",geo:"",notes:""}); setShowForm(false); }} style={st.btn()}>Save Deal</button>
            <button onClick={()=>setShowForm(false)} style={st.btn("ghost")}>Cancel</button>
          </div>
        </div>
      )}
      {dealLog.length===0&&!showForm&&(
        <div style={{ ...st.card({ textAlign:"center", padding:60 }) }}>
          <div style={{ fontSize:32, marginBottom:12 }}>◈</div>
          <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:20, marginBottom:8 }}>No deals logged yet</div>
          <div style={{ fontSize:13, color:C.textSub }}>Start tracking live transactions. This builds the deal fluency that separates top 1% candidates.</div>
        </div>
      )}
      <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
        {dealLog.map(deal=>(
          <div key={deal.id} style={{ ...st.card({ borderLeft:`3px solid ${C.gold}` }) }}>
            <div style={{ ...st.row({ justifyContent:"space-between", marginBottom:8 }) }}>
              <div style={{ ...st.row({ gap:10 }) }}>
                <div style={{ fontWeight:700, fontSize:15 }}>{deal.company}</div>
                <span style={st.tag(C.blue)}>{deal.type}</span>
                {deal.geo&&<span style={st.tag(C.textSub)}>{deal.geo}</span>}
              </div>
              <div style={{ fontSize:11, color:C.textMuted, fontFamily:"'JetBrains Mono',monospace" }}>{deal.date}{deal.size&&` · ${deal.size}`}</div>
            </div>
            {deal.notes&&<div style={{ fontSize:13, color:C.textSub, lineHeight:1.6, borderTop:`1px solid ${C.border}`, paddingTop:10 }}>{deal.notes}</div>}
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── ROOT ────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("dashboard");
  const [day, setDay] = useState(1);
  const [completedDays, setCompletedDays] = useState(new Set());
  const [tasksDone, setTasksDone] = useState({});
  const [cardStats, setCardStats] = useState({});
  const [timer, setTimer] = useState(1500);
  const [timerActive, setTimerActive] = useState(false);
  const [sessionCards, setSessionCards] = useState(0);
  const [dealLog, setDealLog] = useState([]);
  const timerRef = useRef(null);

  // Load from localStorage on mount
  useEffect(() => {
    const d = store.get("hf_day");       if(d) setDay(+d.value||1);
    const cd = store.get("hf_completed"); if(cd) try{ setCompletedDays(new Set(JSON.parse(cd.value))); }catch{}
    const td = store.get("hf_tasks");    if(td) try{ setTasksDone(JSON.parse(td.value)); }catch{}
    const cs = store.get("hf_cards");    if(cs) try{ setCardStats(JSON.parse(cs.value)); }catch{}
    const dl = store.get("hf_deals");    if(dl) try{ setDealLog(JSON.parse(dl.value)); }catch{}
  }, []);

  useEffect(() => {
    if(timerActive){ timerRef.current = setInterval(()=>setTimer(t=>t>0?t-1:(setTimerActive(false),0)),1000); }
    else clearInterval(timerRef.current);
    return ()=>clearInterval(timerRef.current);
  }, [timerActive]);

  const toggleTask = (taskId) => {
    const key = `${day}_${taskId}`;
    const next = { ...tasksDone, [key]: !tasksDone[key] };
    setTasksDone(next); store.set("hf_tasks", JSON.stringify(next));
  };

  const markDayComplete = () => {
    const next = new Set(completedDays); next.add(day);
    setCompletedDays(next); store.set("hf_completed", JSON.stringify([...next]));
    if(day<90){ const nd=day+1; setDay(nd); store.set("hf_day",String(nd)); }
  };

  const handleRate = (rating, cardId) => {
    const today = new Date();
    const nr = new Date(today.getTime()+INTERVALS[rating]*86400000);
    const next = { ...cardStats, [cardId]:{ lastRating:rating, reviews:(cardStats[cardId]?.reviews||0)+1, nextReview:nr.toISOString() } };
    setCardStats(next); setSessionCards(s=>s+1); store.set("hf_cards",JSON.stringify(next));
  };

  const addDeal = (deal) => {
    const d = { ...deal, id:Date.now(), date:new Date().toLocaleDateString() };
    const next = [d,...dealLog].slice(0,100);
    setDealLog(next); store.set("hf_deals",JSON.stringify(next));
  };

  const phase = getPhase(day);

  return (
    <div style={st.app}>
      <FontLoader />
      <style>{`*{box-sizing:border-box}input,select,textarea{color:#ece8d8}input::placeholder,textarea::placeholder{color:#3e3e60}button:hover{opacity:0.85}select option{background:#111128}`}</style>
      <div style={st.header}>
        <div style={{ ...st.row({ gap:20 }) }}>
          <div style={st.logo}>MERIDIAN · Finance</div>
          <div style={{ height:20, width:1, background:C.border }} />
          <div style={{ ...st.row({ gap:8 }) }}>
            <span style={st.dot(phase.color)} />
            <span style={{ fontSize:12, color:phase.color, fontFamily:"'JetBrains Mono',monospace", letterSpacing:"0.1em" }}>{phase.short} — Day {day}/90</span>
          </div>
        </div>
        <div style={st.tabs}>
          {[["dashboard","Dashboard"],["roadmap","Roadmap"],["flashcards","Flashcards"],["deals","Deal Log"]].map(([id,label])=>(
            <button key={id} onClick={()=>setTab(id)} style={st.tab(tab===id)}>{label}</button>
          ))}
        </div>
        <div style={{ textAlign:"right" }}>
          <div style={{ fontSize:10, color:C.textMuted, letterSpacing:"0.1em", textTransform:"uppercase" }}>Streak</div>
          <div style={{ fontSize:18, fontWeight:700, color:C.gold, fontFamily:"'JetBrains Mono',monospace" }}>{completedDays.size}d</div>
        </div>
      </div>
      <div style={st.page}>
        {tab==="dashboard"&&<Dashboard day={day} phase={phase} tasksDone={tasksDone} onToggleTask={toggleTask} timer={timer} timerActive={timerActive} setTimerActive={setTimerActive} setTimer={setTimer} sessionCards={sessionCards} completedDays={completedDays} onDayComplete={markDayComplete} />}
        {tab==="roadmap"&&<Roadmap currentDay={day} completedDays={completedDays} onSetDay={(d)=>{ setDay(d); store.set("hf_day",String(d)); }} />}
        {tab==="flashcards"&&<Flashcards cardStats={cardStats} onRate={handleRate} sessionCards={sessionCards} />}
        {tab==="deals"&&<DealLog dealLog={dealLog} onAddDeal={addDeal} />}
      </div>
    </div>
  );
}
