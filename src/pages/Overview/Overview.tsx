import {
  lazy,
  Suspense,
  type ReactElement,
} from "react";

import ActivityFeed from "../../components/dashboard/ActivityFeed";
import AIStatus from "../../components/dashboard/AIStatus";
import LiveBroadcasts from "../../components/dashboard/LiveBroadcasts";
import StatCard from "../../components/dashboard/StatCard";

import styles from "./Overview.module.css";

/* ========================================================================= */
/* LAZY-LOADED HEAVY 3D HERO                                                 */
/* ========================================================================= */

const HeroCard = lazy(
  () =>
    import(
      "../../components/dashboard/HeroCard"
    ),
);

/* ========================================================================= */
/* TYPES                                                                     */
/* ========================================================================= */

type Stat = {
  label: string;
  value: string;
  change: string;
};

/* ========================================================================= */
/* DASHBOARD STATS                                                           */
/* ========================================================================= */

const stats: Stat[] = [
  {
    label: "Active Streams",
    value: "24",
    change: "+12.5%",
  },
  {
    label: "AI Agents",
    value: "12",
    change: "+8.2%",
  },
  {
    label: "Organizations",
    value: "148",
    change: "+14.8%",
  },
  {
    label: "Broadcasts Today",
    value: "562",
    change: "+21.4%",
  },
];

/* ========================================================================= */
/* HERO LOADING FALLBACK                                                     */
/* ========================================================================= */

function HeroCardFallback(): ReactElement {
  return (
    <div
      aria-hidden="true"
      style={{
        width: "100%",
        minHeight: "420px",
        borderRadius: "24px",
        background:
          "linear-gradient(135deg, rgba(8,12,28,0.98), rgba(13,10,35,0.96))",
        border:
          "1px solid rgba(255,255,255,0.06)",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 72% 48%, rgba(111,82,255,0.14), transparent 35%), radial-gradient(circle at 85% 45%, rgba(65,105,255,0.08), transparent 30%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: "32px",
          top: "50%",
          transform: "translateY(-50%)",
          width: "180px",
          height: "10px",
          borderRadius: "999px",
          background:
            "rgba(255,255,255,0.07)",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: "32px",
          top: "calc(50% + 24px)",
          width: "250px",
          height: "7px",
          borderRadius: "999px",
          background:
            "rgba(255,255,255,0.045)",
        }}
      />

      <div
        style={{
          position: "absolute",
          right: "12%",
          top: "50%",
          width: "190px",
          height: "190px",
          transform:
            "translateY(-50%)",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(111,91,255,0.16), rgba(80,65,190,0.05) 45%, transparent 72%)",
          filter: "blur(8px)",
        }}
      />
    </div>
  );
}

/* ========================================================================= */
/* OVERVIEW                                                                  */
/* ========================================================================= */

export default function Overview(): ReactElement {
  return (
    <div className={styles.page}>
      {/* ================================================================= */}
      {/* HEAVY THREE.JS HERO                                               */}
      {/* ================================================================= */}

      <Suspense
        fallback={
          <HeroCardFallback />
        }
      >
        <HeroCard />
      </Suspense>

      {/* ================================================================= */}
      {/* PERFORMANCE                                                        */}
      {/* ================================================================= */}

      <section
        className={styles.statsSection}
        aria-labelledby="workspace-overview-title"
      >
        <div
          className={styles.sectionHeader}
        >
          <div>
            <span
              className={styles.eyebrow}
            >
              Performance
            </span>

            <h2
              id="workspace-overview-title"
              className={
                styles.sectionTitle
              }
            >
              Workspace overview
            </h2>
          </div>

          <span
            className={styles.period}
          >
            Today
          </span>
        </div>

        <div
          className={styles.statsGrid}
        >
          {stats.map((stat) => (
            <StatCard
              key={stat.label}
              label={stat.label}
              value={stat.value}
              change={stat.change}
            />
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* BROADCAST WORKSPACE                                               */}
      {/* ================================================================= */}

      <section
        className={styles.dashboardGrid}
        aria-label="Broadcast workspace"
      >
        <ActivityFeed />
        <LiveBroadcasts />
      </section>

      {/* ================================================================= */}
      {/* AI SYSTEM STATUS                                                   */}
      {/* ================================================================= */}

      <section
        aria-label="AI system status"
      >
        <AIStatus />
      </section>
    </div>
  );
}