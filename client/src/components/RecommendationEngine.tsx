import React, { useEffect, useMemo, useState } from "react";

/**
 * RecommendationEngine.tsx
 * Drop this file into: src/components/RecommendationEngine.tsx
 * Then use it at the top of your Dashboard page:
 *   import RecommendationEngine from "../components/RecommendationEngine";
 *   <RecommendationEngine />
 *
 * No external deps. Works with React Router v6 projects in Replit.
 * Uses localStorage to persist checklist completion & saved/dismissed cards between sessions.
 */

/**
 * --- Quick wiring notes ---
 * 1) Replace MOCK_ORG_PROFILE / MOCK_SITES / MOCK_GRANTS / MOCK_TRAININGS / MOCK_NETWORKING with your real data sources.
 * 2) Connect your backend later by swapping the mock arrays for API calls.
 * 3) The simple scoring logic is kept transparent and editable at the bottom (scoreGrantForOrg, etc.).
 */

// ------------------------------
// Types
// ------------------------------

type OrgProfile = {
  id: string;
  name: string;
  orgType: "nonprofit" | "cdo" | "municipality" | "other";
  annualBudgetUSD: number; // e.g., 750000
  staffCount: number;
  priorPrograms: string[]; // e.g., ["HOME", "CDBG", "LIHTC"]
  goals: { label: string; target: number; current: number }[]; // for progress bar
};

type Site = {
  id: string;
  address: string;
  city: string;
  state: string;
  zipcode: string;
  tags?: string[]; // e.g., ["BRT corridor", "CLT priority", "Route 66"]
};

type Grant = {
  id: string;
  title: string;
  deadlineISO: string; // 2025-11-15
  eligibleOrgTypes: OrgProfile["orgType"][];
  minBudget?: number;
  requiresPrograms?: string[]; // preferred/prior experience
  recommendedTags?: string[]; // site tags preference
  description?: string;
};

type Training = {
  id: string;
  title: string;
  dateISO: string;
  topicTags: string[]; // e.g., ["HUD", "Compliance", "Construction"]
  description?: string;
};

type Networking = {
  id: string;
  title: string; // e.g., "Tulsa CDFI Alliance – Intro Call"
  description?: string;
  contactEmail?: string;
  url?: string;
};

// Dashboard cards

type CardBase = {
  id: string;
  type: "grant" | "training" | "network" | "visibility";
  title: string;
  subtitle?: string;
  rationale?: string;
  ctaLabel?: string;
};

// ------------------------------
// Mock Data (swap with real sources later)
// ------------------------------

const MOCK_ORG_PROFILE: OrgProfile = {
  id: "org_1",
  name: "Westside Community Partners",
  orgType: "cdo",
  annualBudgetUSD: 850000,
  staffCount: 7,
  priorPrograms: ["HOME", "CDBG"],
  goals: [
    { label: "Affordable units preserved (3-year)", target: 200, current: 60 },
    { label: "New units created (3-year)", target: 120, current: 18 },
  ],
};

const MOCK_SITES: Site[] = [
  {
    id: "site_1",
    address: "501 S Bucy Ave",
    city: "Bartlesville",
    state: "OK",
    zipcode: "74003",
    tags: ["Route 66", "CLT priority"],
  },
  {
    id: "site_2",
    address: "913 S Boulder Ave",
    city: "Tulsa",
    state: "OK",
    zipcode: "74119",
    tags: ["Downtown", "Adaptive reuse"],
  },
];

const MOCK_GRANTS: Grant[] = [
  {
    id: "g1",
    title: "HOME-ARP Capital Grant",
    deadlineISO: "2025-11-15",
    eligibleOrgTypes: ["nonprofit", "cdo", "municipality"],
    minBudget: 300000,
    requiresPrograms: ["HOME"],
    recommendedTags: ["Adaptive reuse"],
    description:
      "Supports development and preservation projects serving people experiencing homelessness and survivors of DV.",
  },
  {
    id: "g2",
    title: "CDBG Neighborhood Revitalization",
    deadlineISO: "2025-10-28",
    eligibleOrgTypes: ["nonprofit", "cdo", "municipality"],
    requiresPrograms: ["CDBG"],
    recommendedTags: ["Route 66"],
    description:
      "Funds infrastructure and community facilities that benefit LMI neighborhoods.",
  },
  {
    id: "g3",
    title: "FHLBank AHP Competitive",
    deadlineISO: "2026-03-01",
    eligibleOrgTypes: ["nonprofit", "cdo"],
    minBudget: 500000,
    description: "Gap financing for affordable rental developments via member banks.",
  },
];

const MOCK_TRAININGS: Training[] = [
  {
    id: "t1",
    title: "HUD Compliance Intensive (2-day)",
    dateISO: "2025-10-12",
    topicTags: ["HUD", "Compliance"],
    description: "Deep dive on Davis-Bacon, procurement, and reporting.",
  },
  {
    id: "t2",
    title: "NMTC 101 for Community Developers",
    dateISO: "2025-11-05",
    topicTags: ["NMTC", "Capital Stack"],
    description: "Basics of NMTC structuring and pipeline prep.",
  },
];

const MOCK_NETWORKING: Networking[] = [
  {
    id: "n1",
    title: "Tulsa CDFI Alliance – Intro Email",
    description: "Start relationship-building for upcoming gap financing requests.",
    contactEmail: "info@tulsacdfialliance.org",
  },
  {
    id: "n2",
    title: "Bank Partner Outreach – Security Bank",
    description: "Explore AHP sponsorship and construction financing.",
    url: "https://securitybank.example.com/community",
  },
];

const VISIBILITY_TASKS = [
  { id: "v1", label: "Update your LinkedIn with last project milestone" },
  { id: "v2", label: "Upload updated staff resumes" },
  { id: "v3", label: "Post ribbon-cutting photos on social media" },
];

// ------------------------------
// Helpers – localStorage keys
// ------------------------------

const LS_PREFIX = "ci_rec_engine_";
const LS_SAVED = `${LS_PREFIX}saveds`;
const LS_DISMISSED = `${LS_PREFIX}dismissed`;
const LS_CHECKLIST = `${LS_PREFIX}checklist`; // { [taskId]: boolean }

// ------------------------------
// Main component
// ------------------------------

const RecommendationEngine: React.FC = () => {
  const [org] = useState<OrgProfile>(MOCK_ORG_PROFILE);
  const [sites] = useState<Site[]>(MOCK_SITES);
  const [savedCardIds, setSavedCardIds] = useState<string[]>(() =>
    JSON.parse(localStorage.getItem(LS_SAVED) || "[]")
  );
  const [dismissedCardIds, setDismissedCardIds] = useState<string[]>(() =>
    JSON.parse(localStorage.getItem(LS_DISMISSED) || "[]")
  );
  const [checklistState, setChecklistState] = useState<Record<string, boolean>>(
    () => JSON.parse(localStorage.getItem(LS_CHECKLIST) || "{}")
  );

  // Build cards from mock data
  const grantCards: CardBase[] = useMemo(() => {
    // Rank grants using simple transparent scoring
    const scored = MOCK_GRANTS.map((g) => ({
      grant: g,
      score: scoreGrantForOrg(g, org, sites),
      site: bestSiteForGrant(g, sites),
    }))
      .filter((x) => x.score > 0) // only relevant
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);

    return scored.map(({ grant, score, site }) => ({
      id: `grant_${grant.id}`,
      type: "grant" as const,
      title: `${grant.title} – Deadline ${formatDate(grant.deadlineISO)}`,
      subtitle: site ? `${site.address}, ${site.city}` : undefined,
      rationale: rationaleForGrant(grant, org, site, score),
      ctaLabel: "View Details",
    }));
  }, [org, sites]);

  const trainingCards: CardBase[] = useMemo(() => {
    return MOCK_TRAININGS.map((t) => ({
      training: t,
      score: scoreTrainingForOrg(t, org),
    }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(({ training, score }) => ({
        id: `training_${training.id}`,
        type: "training" as const,
        title: `${training.title} – ${formatDate(training.dateISO)}`,
        rationale: `Recommended: ${score}% match based on your role managing federal funds`,
        ctaLabel: "Add to Calendar",
      }));
  }, [org]);

  const networkingCards: CardBase[] = useMemo(() => {
    return MOCK_NETWORKING.slice(0, 3).map((n) => ({
      id: `network_${n.id}`,
      type: "network" as const,
      title: n.title,
      rationale: n.description || "Build relationships for upcoming requests",
      ctaLabel: n.contactEmail ? "Copy Email" : "Open Link",
    }));
  }, []);

  const visibilityCards: CardBase[] = useMemo(() => {
    return VISIBILITY_TASKS.map((t) => ({
      id: `visibility_${t.id}`,
      type: "visibility" as const,
      title: t.label,
      rationale: "Boost credibility with funders and partners",
      ctaLabel: "Mark Done",
    }));
  }, []);

  const allCards = useMemo(
    () => [...grantCards, ...trainingCards, ...networkingCards, ...visibilityCards],
    [grantCards, trainingCards, networkingCards, visibilityCards]
  );

  const visibleCards = allCards.filter(
    (c) => !dismissedCardIds.includes(c.id)
  );

  // Persist
  useEffect(() => {
    localStorage.setItem(LS_SAVED, JSON.stringify(savedCardIds));
  }, [savedCardIds]);
  useEffect(() => {
    localStorage.setItem(LS_DISMISSED, JSON.stringify(dismissedCardIds));
  }, [dismissedCardIds]);
  useEffect(() => {
    localStorage.setItem(LS_CHECKLIST, JSON.stringify(checklistState));
  }, [checklistState]);

  // Progress across org goals (averaged)
  const progressPct = useMemo(() => {
    if (!org.goals.length) return 0;
    const ratios = org.goals.map((g) => Math.min(1, g.current / g.target));
    const avg = ratios.reduce((a, b) => a + b, 0) / ratios.length;
    return Math.round(avg * 100);
  }, [org]);

  // Checklist – today / this week
  const todayChecklist = [
    { id: "c1", label: "Draft LOI for top grant" },
    { id: "c2", label: "Email 2 CDFIs to introduce pipeline" },
    { id: "c3", label: "Update LinkedIn headline" },
  ];

  const weekChecklist = [
    { id: "w1", label: "Prepare NMTC documents outline" },
    { id: "w2", label: "Upload updated resumes to platform" },
    { id: "w3", label: "Post last project's outcomes on social" },
  ];

  // Handlers
  const onDismiss = (id: string) => setDismissedCardIds((s) => Array.from(new Set([...s, id])));
  const onSave = (id: string) => setSavedCardIds((s) => Array.from(new Set([...s, id])));

  const toggleChecklist = (id: string) => {
    setChecklistState((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      if (!prev[id] && next[id]) {
        // simple celebration
        try {
          // @ts-ignore
          if (window?.CSS?.supports?.("animation: name")) {
            confetti();
          }
        } catch {}
      }
      return next;
    });
  };

  return (
    <div style={styles.container}>
      {/* Top: Recommendation Carousel */}
      <section style={styles.section}>
        <h2 style={styles.h2}>Today's Recommendations</h2>
        <div style={styles.cardRow}>
          {visibleCards.map((card) => (
            <RecCard
              key={card.id}
              card={card}
              saved={savedCardIds.includes(card.id)}
              onDismiss={() => onDismiss(card.id)}
              onSave={() => onSave(card.id)}
              onPrimary={() => handlePrimary(card)}
            />
          ))}
          {visibleCards.length === 0 && (
            <div style={styles.empty}>You're all caught up — check back tomorrow!</div>
          )}
        </div>
      </section>

      {/* Middle: Gamification Checklist */}
      <section style={styles.section}>
        <h2 style={styles.h2}>Checklist</h2>
        <div style={styles.checklistWrap}>
          <Checklist title="3 things to do today" items={todayChecklist} state={checklistState} onToggle={toggleChecklist} />
          <Checklist title="This week" items={weekChecklist} state={checklistState} onToggle={toggleChecklist} />
        </div>
      </section>

      {/* Bottom: Progress tracker */}
      <section style={styles.section}>
        <h2 style={styles.h2}>Progress toward your vision</h2>
        <ProgressBar percent={progressPct} />
        <ul style={{ marginTop: 8 }}>
          {org.goals.map((g) => (
            <li key={g.label} style={{ fontSize: 14 }}>
              {g.label}: {g.current} / {g.target}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default RecommendationEngine;

// ------------------------------
// Presentational components
// ------------------------------

const RecCard: React.FC<{
  card: CardBase;
  onDismiss: () => void;
  onSave: () => void;
  onPrimary: () => void;
  saved: boolean;
}> = ({ card, onDismiss, onSave, onPrimary, saved }) => {
  const icon = iconForType(card.type);
  return (
    <div style={styles.card}>
      <div style={styles.cardHeader}>
        <span>{icon} {labelForType(card.type)}</span>
        <button onClick={onDismiss} style={styles.ghostBtn} aria-label="Dismiss">✕</button>
      </div>
      <div style={styles.cardTitle}>{card.title}</div>
      {card.subtitle && <div style={styles.cardSubtitle}>{card.subtitle}</div>}
      {card.rationale && <p style={styles.cardRationale}>{card.rationale}</p>}
      <div style={styles.cardActions}>
        <button onClick={onPrimary} style={styles.primaryBtn}>{card.ctaLabel || "Open"}</button>
        <button onClick={onSave} style={styles.secondaryBtn}>{saved ? "Saved" : "Save for later"}</button>
      </div>
    </div>
  );
};

const Checklist: React.FC<{
  title: string;
  items: { id: string; label: string }[];
  state: Record<string, boolean>;
  onToggle: (id: string) => void;
}> = ({ title, items, state, onToggle }) => {
  return (
    <div style={styles.checklist}>
      <h3 style={styles.h3}>{title}</h3>
      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {items.map((it) => (
          <li key={it.id} style={styles.checkItem}>
            <label style={styles.checkLabel}>
              <input
                type="checkbox"
                checked={!!state[it.id]}
                onChange={() => onToggle(it.id)}
              />
              <span style={{ marginLeft: 8 }}>{it.label}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
};

const ProgressBar: React.FC<{ percent: number }> = ({ percent }) => {
  return (
    <div style={styles.progressOuter} aria-label={`Progress ${percent}%`}>
      <div style={{ ...styles.progressInner, width: `${Math.min(100, Math.max(0, percent))}%` }} />
      <span style={styles.progressLabel}>{percent}%</span>
    </div>
  );
};

// ------------------------------
// Styles (inline for zero-deps drop-in)
// ------------------------------

const styles: Record<string, React.CSSProperties> = {
  container: { padding: 16, maxWidth: 1200, margin: "0 auto" },
  section: { marginBottom: 24 },
  h2: { fontSize: 20, fontWeight: 700, margin: "8px 0 12px" },
  h3: { fontSize: 16, fontWeight: 600, margin: "0 0 8px" },
  cardRow: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 12 },
  card: { border: "1px solid #e5e7eb", borderRadius: 12, padding: 12, boxShadow: "0 2px 10px rgba(0,0,0,0.04)", background: "#fff", display: "flex", flexDirection: "column", justifyContent: "space-between" },
  cardHeader: { display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 12, color: "#475569" },
  cardTitle: { fontSize: 16, fontWeight: 700, marginTop: 6 },
  cardSubtitle: { fontSize: 13, color: "#475569", marginTop: 2 },
  cardRationale: { fontSize: 13, color: "#334155", margin: "8px 0" },
  cardActions: { display: "flex", gap: 8, marginTop: 8 },
  primaryBtn: { padding: "8px 10px", borderRadius: 10, border: "1px solid #2563eb", background: "#2563eb", color: "#fff", cursor: "pointer" },
  secondaryBtn: { padding: "8px 10px", borderRadius: 10, border: "1px solid #cbd5e1", background: "#fff", color: "#0f172a", cursor: "pointer" },
  ghostBtn: { border: "none", background: "transparent", color: "#64748b", cursor: "pointer" },
  empty: { padding: 16, color: "#475569", border: "1px dashed #cbd5e1", borderRadius: 12 },
  checklistWrap: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 12 },
  checklist: { border: "1px solid #e5e7eb", borderRadius: 12, padding: 12, background: "#fff" },
  checkItem: { padding: "6px 0", borderBottom: "1px solid #f1f5f9" },
  checkLabel: { display: "flex", alignItems: "center", fontSize: 14 },
  progressOuter: { position: "relative", height: 16, background: "#f1f5f9", borderRadius: 999, overflow: "hidden" },
  progressInner: { height: "100%", background: "#22c55e" },
  progressLabel: { position: "absolute", top: -24, right: 0, fontSize: 12, color: "#334155" },
};

// ------------------------------
// Utils & simple scoring
// ------------------------------

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString();
}

function iconForType(t: CardBase["type"]) {
  switch (t) {
    case "grant":
      return "💸";
    case "training":
      return "🎓";
    case "network":
      return "🤝";
    case "visibility":
      return "📣";
    default:
      return "🧩";
  }
}

function labelForType(t: CardBase["type"]) {
  return t.charAt(0).toUpperCase() + t.slice(1);
}

function rationaleForGrant(grant: Grant, org: OrgProfile, site: Site | null, score: number) {
  const bits: string[] = [];
  bits.push(`${score}% match`);
  if (grant.minBudget && org.annualBudgetUSD >= grant.minBudget) bits.push(`org budget meets threshold`);
  if (grant.requiresPrograms?.length) {
    const matched = grant.requiresPrograms.filter((p) => org.priorPrograms.includes(p));
    if (matched.length) bits.push(`prior experience: ${matched.join(", ")}`);
  }
  if (site && grant.recommendedTags?.length) {
    const stags = new Set(site.tags || []);
    const tagMatch = grant.recommendedTags.filter((t) => stags.has(t));
    if (tagMatch.length) bits.push(`site fit: ${tagMatch.join(", ")}`);
  }
  return bits.join(" · ");
}

function bestSiteForGrant(grant: Grant, sites: Site[]): Site | null {
  if (!sites.length) return null;
  if (!grant.recommendedTags?.length) return sites[0] || null;
  // choose site with most tag overlap
  const scored = sites.map((s) => {
    const overlap = (s.tags || []).filter((t) => grant.recommendedTags!.includes(t)).length;
    return { s, overlap };
  });
  scored.sort((a, b) => b.overlap - a.overlap);
  return scored[0]?.s || sites[0] || null;
}

function scoreGrantForOrg(grant: Grant, org: OrgProfile, sites: Site[]) {
  let score = 0;
  // org type eligibility
  if (grant.eligibleOrgTypes.includes(org.orgType)) score += 35;
  // budget threshold
  if (!grant.minBudget || org.annualBudgetUSD >= grant.minBudget) score += 20;
  // prior program experience
  if (grant.requiresPrograms?.length) {
    const hasAny = grant.requiresPrograms.some((p) => org.priorPrograms.includes(p));
    if (hasAny) score += 25;
  } else {
    score += 10; // neutral boost
  }
  // site tag alignment
  const site = bestSiteForGrant(grant, sites);
  if (site && grant.recommendedTags?.length) {
    const overlap = (site.tags || []).filter((t) => grant.recommendedTags!.includes(t)).length;
    score += Math.min(20, overlap * 10);
  }
  return Math.min(100, score);
}

function scoreTrainingForOrg(training: Training, org: OrgProfile) {
  // Simple heuristic: HUD/Compliance/NMTC topics boosted if org used HOME/CDBG or plans NMTC
  let score = 0;
  if (training.topicTags.includes("HUD") || training.topicTags.includes("Compliance")) {
    if (org.priorPrograms.includes("HOME") || org.priorPrograms.includes("CDBG")) score += 50;
  }
  if (training.topicTags.includes("NMTC")) score += 30; // org is exploring advanced capital
  if (org.staffCount <= 10) score += 10; // capacity building
  return Math.min(100, score);
}

// Very tiny confetti (CSS-free). For production, swap with a library if desired.
function confetti() {
  const burst = document.createElement("div");
  burst.textContent = "🎉";
  Object.assign(burst.style, {
    position: "fixed",
    right: "16px",
    bottom: "16px",
    fontSize: "28px",
    animation: "fadeUp 1200ms ease-out forwards",
    pointerEvents: "none",
  } as CSSStyleDeclaration);
  document.body.appendChild(burst);
  setTimeout(() => burst.remove(), 1300);
}

// Add missing handler function
function handlePrimary(card: CardBase) {
  console.log("Primary action for card:", card.id, card.type);
  // This function handles the primary CTA button clicks
  // You can implement specific behavior based on card type
  switch (card.type) {
    case "grant":
      console.log("Opening grant details for:", card.title);
      break;
    case "training":
      console.log("Adding training to calendar:", card.title);
      break;
    case "network":
      console.log("Opening networking opportunity:", card.title);
      break;
    case "visibility":
      console.log("Marking visibility task as done:", card.title);
      break;
    default:
      console.log("Unknown card type");
  }
}