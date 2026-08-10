import {
  IconAlertCircle,
  IconBroadcast,
  IconCheck,
  IconChevronRight,
  IconClock,
  IconFileAnalytics,
  IconFilter,
  IconPlayerPlay,
  IconSearch,
  IconSettings,
  IconSparkles,
  IconUpload,
  IconUser,
} from "@tabler/icons-react";
import { useMemo, useState, type ReactElement } from "react";

import styles from "./Activity.module.css";

type ActivityType =
  | "All"
  | "Broadcast"
  | "AI"
  | "System"
  | "User";

type ActivityStatus =
  | "Completed"
  | "Running"
  | "Warning";

type ActivityItem = {
  id: number;
  title: string;
  description: string;
  type: Exclude<ActivityType, "All">;
  status: ActivityStatus;
  actor: string;
  time: string;
};

const activities: ActivityItem[] = [
  {
    id: 1,
    title: "Broadcast optimization completed",
    description:
      "AI optimized the streaming configuration for Global Product Launch 2026.",
    type: "AI",
    status: "Completed",
    actor: "AI Broadcast Assistant",
    time: "2 min ago",
  },
  {
    id: 2,
    title: "Global Product Launch 2026 started",
    description:
      "The broadcast went live successfully on the configured destinations.",
    type: "Broadcast",
    status: "Running",
    actor: "Mr Firdos",
    time: "8 min ago",
  },
  {
    id: 3,
    title: "Media asset uploaded",
    description:
      "Product Launch Thumbnail.jpg was added to the Media Library.",
    type: "User",
    status: "Completed",
    actor: "Mr Firdos",
    time: "18 min ago",
  },
  {
    id: 4,
    title: "Audience intelligence generated",
    description:
      "AI generated new audience engagement recommendations.",
    type: "AI",
    status: "Completed",
    actor: "AI Broadcast Assistant",
    time: "32 min ago",
  },
  {
    id: 5,
    title: "Moderation workflow is running",
    description:
      "Automated moderation rules are currently active for live broadcasts.",
    type: "AI",
    status: "Running",
    actor: "AI Broadcast Assistant",
    time: "41 min ago",
  },
  {
    id: 6,
    title: "YouTube Live integration connected",
    description:
      "The workspace successfully connected to the YouTube Live destination.",
    type: "System",
    status: "Completed",
    actor: "System",
    time: "1 hour ago",
  },
  {
    id: 7,
    title: "Scheduled broadcast updated",
    description:
      "AI Infrastructure Deep Dive schedule was updated successfully.",
    type: "Broadcast",
    status: "Completed",
    actor: "Mr Firdos",
    time: "2 hours ago",
  },
  {
    id: 8,
    title: "Streaming health warning detected",
    description:
      "A temporary bitrate fluctuation was detected during a live session.",
    type: "System",
    status: "Warning",
    actor: "PulseLive Monitor",
    time: "3 hours ago",
  },
  {
    id: 9,
    title: "Analytics report generated",
    description:
      "The latest workspace performance report is ready for review.",
    type: "System",
    status: "Completed",
    actor: "Analytics Engine",
    time: "5 hours ago",
  },
  {
    id: 10,
    title: "Workspace settings updated",
    description:
      "Broadcast notification preferences were updated.",
    type: "User",
    status: "Completed",
    actor: "Mr Firdos",
    time: "Yesterday",
  },
];

const activityTypes: ActivityType[] = [
  "All",
  "Broadcast",
  "AI",
  "System",
  "User",
];

export default function Activity(): ReactElement {
  const [activeType, setActiveType] =
    useState<ActivityType>("All");

  const [search, setSearch] = useState("");

  const filteredActivities = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return activities.filter((activity) => {
      const matchesType =
        activeType === "All" ||
        activity.type === activeType;

      const matchesSearch =
        normalizedSearch.length === 0 ||
        activity.title
          .toLowerCase()
          .includes(normalizedSearch) ||
        activity.description
          .toLowerCase()
          .includes(normalizedSearch) ||
        activity.actor
          .toLowerCase()
          .includes(normalizedSearch);

      return matchesType && matchesSearch;
    });
  }, [activeType, search]);

  const getActivityIcon = (
    type: ActivityItem["type"],
  ): ReactElement => {
    switch (type) {
      case "Broadcast":
        return (
          <IconBroadcast size={18} stroke={1.8} />
        );

      case "AI":
        return (
          <IconSparkles size={18} stroke={1.8} />
        );

      case "System":
        return (
          <IconSettings size={18} stroke={1.8} />
        );

      case "User":
        return <IconUser size={18} stroke={1.8} />;

      default:
        return (
          <IconFileAnalytics size={18} stroke={1.8} />
        );
    }
  };

  const getStatusClassName = (
    status: ActivityStatus,
  ): string => {
    if (status === "Completed") {
      return styles.statusCompleted;
    }

    if (status === "Running") {
      return styles.statusRunning;
    }

    return styles.statusWarning;
  };

  const getStatusIcon = (
    status: ActivityStatus,
  ): ReactElement => {
    if (status === "Completed") {
      return <IconCheck size={12} stroke={2} />;
    }

    if (status === "Running") {
      return (
        <IconPlayerPlay size={12} stroke={2} />
      );
    }

    return (
      <IconAlertCircle size={12} stroke={2} />
    );
  };

  return (
    <main className={styles.page}>
      <header className={styles.pageHeader}>
        <div className={styles.pageHeaderContent}>
          <span className={styles.eyebrow}>
            Workspace history
          </span>

          <h1 className={styles.title}>Activity</h1>

          <p className={styles.subtitle}>
            Review broadcasts, AI workflows, system events,
            and user actions across your workspace.
          </p>
        </div>

        <button
          type="button"
          className={styles.filterButton}
        >
          <IconFilter size={16} stroke={1.9} />
          Activity filters
        </button>
      </header>

      <section
        className={styles.summaryGrid}
        aria-label="Activity summary"
      >
        <article className={styles.summaryCard}>
          <span className={styles.summaryLabel}>
            Events today
          </span>

          <strong className={styles.summaryValue}>
            128
          </strong>

          <span className={styles.summaryMeta}>
            Across your workspace
          </span>
        </article>

        <article className={styles.summaryCard}>
          <span className={styles.summaryLabel}>
            AI actions
          </span>

          <strong className={styles.summaryValue}>
            46
          </strong>

          <span className={styles.summaryMeta}>
            Automated workflows
          </span>
        </article>

        <article className={styles.summaryCard}>
          <span className={styles.summaryLabel}>
            Broadcast events
          </span>

          <strong className={styles.summaryValue}>
            31
          </strong>

          <span className={styles.summaryMeta}>
            Live and scheduled
          </span>
        </article>

        <article className={styles.summaryCard}>
          <span className={styles.summaryLabel}>
            System alerts
          </span>

          <strong className={styles.summaryValue}>
            3
          </strong>

          <span className={styles.summaryMeta}>
            Require attention
          </span>
        </article>
      </section>

      <section
        className={styles.controlBar}
        aria-label="Activity controls"
      >
        <div
          className={styles.tabs}
          role="tablist"
          aria-label="Activity type"
        >
          {activityTypes.map((type) => (
            <button
              key={type}
              type="button"
              role="tab"
              aria-selected={activeType === type}
              className={`${styles.tab} ${
                activeType === type
                  ? styles.activeTab
                  : ""
              }`}
              onClick={() => setActiveType(type)}
            >
              {type}
            </button>
          ))}
        </div>

        <label className={styles.search}>
          <IconSearch
            size={16}
            stroke={1.8}
            aria-hidden="true"
          />

          <input
            type="search"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder="Search activity..."
            aria-label="Search activity"
          />
        </label>
      </section>

      <section
        className={styles.activityCard}
        aria-label="Activity timeline"
      >
        <div className={styles.sectionHeader}>
          <div>
            <h2 className={styles.sectionTitle}>
              Recent activity
            </h2>

            <p className={styles.sectionDescription}>
              Latest events and actions from your PulseLive
              workspace.
            </p>
          </div>

          <span className={styles.eventCount}>
            {filteredActivities.length} events
          </span>
        </div>

        <div className={styles.activityList}>
          {filteredActivities.length > 0 ? (
            filteredActivities.map((activity) => (
              <article
                key={activity.id}
                className={styles.activityItem}
              >
                <div
                  className={styles.activityIcon}
                  aria-hidden="true"
                >
                  {getActivityIcon(activity.type)}
                </div>

                <div className={styles.activityContent}>
                  <div className={styles.activityTitleRow}>
                    <h3 className={styles.activityTitle}>
                      {activity.title}
                    </h3>

                    <span
                      className={`${styles.statusBadge} ${getStatusClassName(
                        activity.status,
                      )}`}
                    >
                      {getStatusIcon(activity.status)}
                      {activity.status}
                    </span>
                  </div>

                  <p className={styles.activityDescription}>
                    {activity.description}
                  </p>

                  <div className={styles.activityMeta}>
                    <span className={styles.actor}>
                      {activity.actor}
                    </span>

                    <span className={styles.activityTime}>
                      <IconClock
                        size={12}
                        stroke={1.8}
                        aria-hidden="true"
                      />
                      {activity.time}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  className={styles.activityAction}
                  aria-label={`Open ${activity.title}`}
                >
                  <IconChevronRight
                    size={17}
                    stroke={1.8}
                    aria-hidden="true"
                  />
                </button>
              </article>
            ))
          ) : (
            <div className={styles.emptyState}>
              <IconSearch size={24} stroke={1.7} />

              <h3>No activity found</h3>

              <p>
                Try a different search term or activity
                category.
              </p>
            </div>
          )}
        </div>
      </section>

      <section
        className={styles.retentionCard}
        aria-label="Activity information"
      >
        <div className={styles.retentionContent}>
          <div
            className={styles.retentionIcon}
            aria-hidden="true"
          >
            <IconUpload size={20} stroke={1.8} />
          </div>

          <div className={styles.retentionInfo}>
            <h2 className={styles.retentionTitle}>
              Activity retention
            </h2>

            <p className={styles.retentionDescription}>
              Workspace activity is retained for operational
              visibility and audit history.
            </p>
          </div>

          <button
            type="button"
            className={styles.retentionButton}
          >
            View activity settings
          </button>
        </div>
      </section>
    </main>
  );
}