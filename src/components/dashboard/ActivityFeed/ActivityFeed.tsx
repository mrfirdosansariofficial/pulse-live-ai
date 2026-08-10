import {
  IconActivity,
  IconAlertCircle,
  IconBroadcast,
  IconCheck,
  IconRobot,
  IconSettings,
  IconSparkles,
} from "@tabler/icons-react";
import type { ReactElement } from "react";

import styles from "./ActivityFeed.module.css";

type ActivityType = "broadcast" | "ai" | "success" | "alert" | "system";

type Activity = {
  id: string;
  type: ActivityType;
  title: string;
  description: string;
  time: string;
};

const activities: Activity[] = [
  {
    id: "activity-1",
    type: "broadcast",
    title: "Broadcast started",
    description: "Global Product Launch is now live.",
    time: "2 min ago",
  },
  {
    id: "activity-2",
    type: "ai",
    title: "AI Director optimized stream",
    description: "Scene transitions and audio levels adjusted.",
    time: "8 min ago",
  },
  {
    id: "activity-3",
    type: "success",
    title: "Broadcast completed",
    description: "Weekly Leadership Townhall completed successfully.",
    time: "24 min ago",
  },
  {
    id: "activity-4",
    type: "alert",
    title: "Stream health warning",
    description: "Latency increased on Broadcast #1842.",
    time: "31 min ago",
  },
  {
    id: "activity-5",
    type: "system",
    title: "Integration synchronized",
    description: "YouTube Live connection synchronized successfully.",
    time: "46 min ago",
  },
];

const activityIcons: Record<ActivityType, typeof IconActivity> = {
  broadcast: IconBroadcast,
  ai: IconSparkles,
  success: IconCheck,
  alert: IconAlertCircle,
  system: IconSettings,
};

export default function ActivityFeed(): ReactElement {
  return (
    <section className={styles.card} aria-labelledby="activity-feed-title">
      <header className={styles.header}>
        <div className={styles.titleGroup}>
          <div className={styles.titleIcon} aria-hidden="true">
            <IconActivity size={17} stroke={1.9} />
          </div>

          <div>
            <span className={styles.eyebrow}>Workspace</span>

            <h2 id="activity-feed-title" className={styles.title}>
              Recent activity
            </h2>
          </div>
        </div>

        <button type="button" className={styles.viewButton}>
          View all
        </button>
      </header>

      <div className={styles.list}>
        {activities.map((activity) => {
          const Icon = activityIcons[activity.type];

          return (
            <article key={activity.id} className={styles.item}>
              <div
                className={`${styles.activityIcon} ${styles[activity.type]}`}
                aria-hidden="true"
              >
                <Icon size={16} stroke={1.9} />
              </div>

              <div className={styles.content}>
                <div className={styles.itemHeader}>
                  <h3 className={styles.itemTitle}>{activity.title}</h3>

                  <time className={styles.time}>{activity.time}</time>
                </div>

                <p className={styles.description}>
                  {activity.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      <footer className={styles.footer}>
        <div className={styles.status}>
          <span className={styles.statusDot} aria-hidden="true" />
          <IconRobot size={14} stroke={1.9} />
          AI monitoring is active
        </div>
      </footer>
    </section>
  );
}