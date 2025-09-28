// src/components/RecommendationEngine.tsx
import React, { useEffect, useMemo, useState } from "react";

/**
 * RecommendationEngine.tsx
 * Right-side collapsible panel for "Today's Recommendations"
 * - Circular progress ring in the header
 * - Column list of actionable items with dot indicators
 * - View Details navigates to other tabs (React Router v6)
 * - Completion toggles feed the ring; state persisted in localStorage
 *
 * Drop into: src/components/RecommendationEngine.tsx
 * Use on dashboard: <RecommendationEngine />
 */

// ------------------------------
// Types
// ------------------------------
type OrgProfile = {
  id: string;
  name: string;
  orgType: "nonprofit" | "cdo" | "municipality" | "other";
  annualBudgetUSD: number;
  staffCount: number;
  priorPrograms: string[]; // e.g., ["HOME", "CDBG", "LIHTC"]
  goals: { label: string; target: number; current: number }[];
};

type Site = {
  id: string;
  address: string;
  city: string;
  state: string;
  zipcode: string;
  tags?: string[];
};

type Grant = {
  id: string;
  title: string;
  deadlineISO: string;
  eligibleOrgTypes: OrgProfile["orgType"][];
  minBudget?: number;
  requiresPrograms?: string[];
  recommendedTags?: string[];
  description?: string;
};

type Training = {
  id: string;
  title: string;
  dateISO: string;
  topicTags: string[];
  description?: string;
};

type Networking = {
  id: string;
  title: string;
  description?: string;
  contactEmail?: string;
  url?: string;
};

type CardBase = {
  id: string;
  type: "grant" | "training" | "network" | "visibility";
  title: string;
  subtitle?: string;
  rationale?: string;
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
    deadlineISO: "2025-10-27",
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
  { id: "v1", label: "Update LinkedIn with last project milestone" },
  { id: "v2", label: "Upload updated staff resumes" },
  { id: "v3", label: "Post ribbon-cutting photos on social media" },
];

// ------------------------------
// Storage keys
// ------------------------------
const LS_PREFIX = "ci_rec_engine_";
const LS_TODAY = `${LS_PREFIX}today_completed`; // { [taskId]: boolean }

// ------------------------------
// Component
// ------------------------------
interface RecommendationEngineProps {
  onNavigateToView?: (view: string) => void;
}

const RecommendationEngine: React.FC<RecommendationEngineProps> = ({ onNavigateToView }) => {

  const [org] = useState<OrgProfile>(MOCK_ORG_PROFILE);
  const [sites] = useState<Site[]>(MOCK_SITES);
  const [open, setOpen] = useState<boolean>(true);
  const [completed, setCompleted] = useState<Record<string, boolean>>(
    () => JSON.parse(localStorage.getItem(LS_TODAY) || "{}")
  );

  // Build ranked grants (why + site) and assemble "today" items
  const grantCards: CardBase[] = useMemo(() => {
    const scored = MOCK_GRANTS.map((g) => ({
      grant: g,
      score: scoreGrantForOrg(g, org, sites),
      site: bestSiteForGrant(g, sites),
    }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);

    return scored.map(({ grant, score, site }) => ({
      id: `grant_${grant.id}`,
      type: "grant" as const,
      title: `${grant.title} – Deadline ${formatDate(grant.deadlineISO)}`,
      subtitle: site ? `${site.address}, ${site.city}` : undefined,
      rationale: rationaleForGrant(grant, org, site, score),
    }));
  }, [org, sites]);

  const trainingCards: CardBase[] = useMemo(
    () =>
      MOCK_TRAININGS.map((t) => ({ t, score: scoreTrainingForOrg(t, org) }))
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 2)
        .map(({ t, score }) => ({
          id: `training_${t.id}`,
          type: "training" as const,
          title: `${t.title} – ${formatDate(t.dateISO)}`,
          rationale: `Recommended (${score}% match) for your federal-funds role`,
        })),
    [org]
  );

  const networkingCards: CardBase[] = useMemo(
    () =>
      MOCK_NETWORKING.slice(0, 2).map((n) => ({
        id: `network_${n.id}`,
        type: "network" as const,
        title: n.title,
        rationale: n.description,
      })),
    []
  );

  const visibilityCards: CardBase[] = useMemo(
    () =>
      VISIBILITY_TASKS.map((t) => ({
        id: `visibility_${t.id}`,
        type: "visibility" as const,
        title: t.label,
        rationale: "Boost credibility with funders and partners",
      })),
    []
  );

  // Combine into "today" list (rank grants high, then training, networking, visibility)
  const todayItems = useMemo(
    () => [...grantCards, ...trainingCards, ...networkingCards, ...visibilityCards],
    [grantCards, trainingCards, networkingCards, visibilityCards]
  );

  // Persist completion toggles
  useEffect(() => {
    localStorage.setItem(LS_TODAY, JSON.stringify(completed));
  }, [completed]);

  // Progress for the circular ring (% of today's items completed)
  const percent = useMemo(() => {
    if (!todayItems.length) return 0;
    const done = todayItems.filter((i) => completed[i.id]).length;
    return Math.round((done / todayItems.length) * 100);
  }, [todayItems, completed]);

  // View mapping for "View details" - maps to internal dashboard views
  const viewForType: Record<CardBase["type"], string> = {
    grant: "grants",
    training: "learning",
    network: "partners",
    visibility: "settings", // or could be a profile/marketing view
  };

  const handleView = (item: CardBase) => {
    const targetView = viewForType[item.type];
    if (onNavigateToView && targetView) {
      onNavigateToView(targetView);
    } else {
      // Fallback: just log the action if no navigation handler provided
      console.log(`Navigate to ${targetView} for item:`, item.id);
    }
  };

  const toggleItem = (id: string) =>
    setCompleted((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div style={styles.container}>
      {/* Right-side dropdown panel */}
      <aside style={styles.rightPanel}>
        <button
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          style={styles.headerBtn}
        >
          <span style={styles.headerText}>Today's Recommendations</span>
          <div style={styles.headerRight}>
            <CircularProgress percent={percent} size={48} stroke={6} />
            <Chevron open={open} />
          </div>
        </button>

        {open && (
          <div style={styles.dropdownBody}>
            {todayItems.map((item) => {
              const isDone = !!completed[item.id];
              return (
                <div key={item.id} style={styles.itemRow}>
                  <span
                    title={isDone ? "Complete" : "Incomplete"}
                    style={{
                      ...styles.dot,
                      background: isDone ? "#22c55e" : "#cbd5e1",
                    }}
                  />
                  <div style={styles.itemCol}>
                    <div style={styles.itemTitle}>{item.title}</div>
                    {item.rationale && (
                      <div style={styles.itemSub}>{item.rationale}</div>
                    )}
                  </div>
                  <div style={styles.itemActions}>
                    <button style={styles.linkBtn} onClick={() => handleView(item)}>
                      View details
                    </button>
                    <button
                      style={{
                        ...styles.badgeBtn,
                        background: isDone ? "#22c55e" : "#e2e8f0",
                        color: isDone ? "#fff" : "#0f172a",
                      }}
                      onClick={() => toggleItem(item.id)}
                    >
                      {isDone ? "Complete" : "Incomplete"}
                    </button>
                  </div>
                </div>
              );
            })}

            {!todayItems.length && (
              <div style={styles.empty}>You're all caught up — check back tomorrow!</div>
            )}
          </div>
        )}
      </aside>

      {/* You can keep the rest of your dashboard content below */}
      <section style={{ marginTop: 16 }}>
        <h2 style={styles.h2}>Progress toward your vision</h2>
        <LinearProgress
          percent={overallVisionProgress(org)}
          label="Overall strategic plan"
        />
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
// Presentational bits
// ------------------------------
const Chevron: React.FC<{ open: boolean }> = ({ open }) => (
  <span
    aria-hidden
    style={{
      display: "inline-block",
      marginLeft: 8,
      transform: open ? "rotate(180deg)" : "rotate(0deg)",
      transition: "transform 160ms ease",
      color: "#475569",
      fontSize: 18,
      lineHeight: "1",
    }}
  >
    ▾
  </span>
);

const CircularProgress: React.FC<{
  percent: number;
  size?: number;
  stroke?: number;
}> = ({ percent, size = 56, stroke = 8 }) => {
  const p = Math.min(100, Math.max(0, percent));
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const off = c * (1 - p / 100);
  return (
    <svg width={size} height={size} style={{ display: "block" }}>
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        stroke="#e5e7eb"
        strokeWidth={stroke}
        fill="none"
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        stroke="#6366f1"
        strokeWidth={stroke}
        fill="none"
        strokeDasharray={`${c} ${c}`}
        strokeDashoffset={off}
        strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={size * 0.32}
        fill="#0f172a"
      >
        {p}%
      </text>
    </svg>
  );
};

const LinearProgress: React.FC<{ percent: number; label?: string }> = ({
  percent,
  label,
}) => (
  <div>
    {label && (
      <div style={{ fontSize: 13, color: "#334155", marginBottom: 6 }}>{label}</div>
    )}
    <div style={styles.progressOuter} aria-label={`Progress ${percent}%`}>
      <div
        style={{
          ...styles.progressInner,
          width: `${Math.min(100, Math.max(0, percent))}%`,
        }}
      />
    </div>
  </div>
);

// ------------------------------
// Styles (inline)
// ------------------------------
const styles: Record<string, React.CSSProperties> = {
  container: { padding: 16, maxWidth: 1200, margin: "0 auto" },

  // Right-side panel
  rightPanel: {
    marginLeft: "auto",
    width: 420,
    maxWidth: "100%",
    border: "1px solid #e5e7eb",
    borderRadius: 14,
    background: "#fff",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },
  headerBtn: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    padding: "12px 14px",
    background: "#fff",
    border: "none",
    borderBottom: "1px solid #e5e7eb",
    cursor: "pointer",
  },
  headerText: { fontWeight: 700, fontSize: 16, color: "#0f172a" },
  headerRight: { display: "flex", alignItems: "center" },

  dropdownBody: { padding: 12 },

  itemRow: {
    display: "grid",
    gridTemplateColumns: "16px 1fr auto",
    gap: 10,
    alignItems: "center",
    padding: "10px 6px",
    borderBottom: "1px solid #f1f5f9",
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: "50%",
  },
  itemCol: { minWidth: 0 },
  itemTitle: { fontSize: 14, fontWeight: 600, color: "#0f172a" },
  itemSub: { fontSize: 12, color: "#475569", marginTop: 2 },
  itemActions: { display: "flex", alignItems: "center", gap: 8 },

  linkBtn: {
    padding: "6px 8px",
    borderRadius: 10,
    border: "1px solid #cbd5e1",
    background: "#fff",
    cursor: "pointer",
  },
  badgeBtn: {
    padding: "6px 10px",
    borderRadius: 999,
    border: "1px solid transparent",
    cursor: "pointer",
    fontSize: 12,
  },

  h2: { fontSize: 18, fontWeight: 700, margin: "18px 0 8px" },

  progressOuter: {
    height: 14,
    background: "#f1f5f9",
    borderRadius: 999,
    overflow: "hidden",
  },
  progressInner: { height: "100%", background: "#22c55e" },

  empty: {
    padding: 12,
    color: "#475569",
    border: "1px dashed #cbd5e1",
    borderRadius: 10,
    fontSize: 13,
  },
};

// ------------------------------
// Utils & simple scoring
// ------------------------------
function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString();
}

function rationaleForGrant(
  grant: Grant,
  org: OrgProfile,
  site: Site | null,
  score: number
) {
  const bits: string[] = [];
  bits.push(`${score}% match`);
  if (grant.minBudget && org.annualBudgetUSD >= grant.minBudget)
    bits.push(`org budget meets threshold`);
  if (grant.requiresPrograms?.length) {
    const matched = grant.requiresPrograms.filter((p) =>
      org.priorPrograms.includes(p)
    );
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
  const scored = sites.map((s) => {
    const overlap = (s.tags || []).filter((t) =>
      grant.recommendedTags!.includes(t)
    ).length;
    return { s, overlap };
  });
  scored.sort((a, b) => b.overlap - a.overlap);
  return scored[0]?.s || sites[0] || null;
}

function scoreGrantForOrg(grant: Grant, org: OrgProfile, sites: Site[]) {
  let score = 0;
  if (grant.eligibleOrgTypes.includes(org.orgType)) score += 35;
  if (!grant.minBudget || org.annualBudgetUSD >= grant.minBudget) score += 20;
  if (grant.requiresPrograms?.length) {
    const hasAny = grant.requiresPrograms.some((p) =>
      org.priorPrograms.includes(p)
    );
    if (hasAny) score += 25;
  } else {
    score += 10;
  }
  const site = bestSiteForGrant(grant, sites);
  if (site && grant.recommendedTags?.length) {
    const overlap = (site.tags || []).filter((t) =>
      grant.recommendedTags!.includes(t)
    ).length;
    score += Math.min(20, overlap * 10);
  }
  return Math.min(100, score);
}

function scoreTrainingForOrg(training: Training, org: OrgProfile) {
  let score = 0;
  if (training.topicTags.includes("HUD") || training.topicTags.includes("Compliance")) {
    if (org.priorPrograms.includes("HOME") || org.priorPrograms.includes("CDBG"))
      score += 50;
  }
  if (training.topicTags.includes("NMTC")) score += 30;
  if (org.staffCount <= 10) score += 10;
  return Math.min(100, score);
}

function overallVisionProgress(org: OrgProfile) {
  if (!org.goals.length) return 0;
  const ratios = org.goals.map((g) => Math.min(1, g.current / g.target));
  return Math.round((ratios.reduce((a, b) => a + b, 0) / ratios.length) * 100);
}