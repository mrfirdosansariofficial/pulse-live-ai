import {
  IconActivity,
  IconAdjustments,
  IconBroadcast,
  IconBuilding,
  IconCalendarEvent,
  IconChartBar,
  IconDashboard,
  IconFileAnalytics,
  IconLivePhoto,
  IconPlugConnected,
  IconSettings,
  IconSparkles,
  IconTemplate,
} from "@tabler/icons-react";
import { NavLink } from "react-router-dom";
import type { ReactElement } from "react";

import styles from "./Sidebar.module.css";

type NavigationItem = {
  label: string;
  path: string;
  icon: typeof IconDashboard;
};

const navigationItems: NavigationItem[] = [
  {
    label: "Dashboard",
    path: "/",
    icon: IconDashboard,
  },
  {
    label: "Marketplace",
    path: "/marketplace",
    icon: IconTemplate,
  },
  {
    label: "Broadcasts",
    path: "/broadcasts",
    icon: IconLivePhoto,
  },
  {
    label: "Calendar",
    path: "/calendar",
    icon: IconCalendarEvent,
  },
  {
    label: "Create Broadcast",
    path: "/broadcasts/create",
    icon: IconBroadcast,
  },
  {
    label: "AI Studio",
    path: "/ai-studio",
    icon: IconSparkles,
  },
  {
    label: "Analytics",
    path: "/analytics",
    icon: IconChartBar,
  },
  {
    label: "Organizations",
    path: "/organizations",
    icon: IconBuilding,
  },
  {
    label: "Media Library",
    path: "/media",
    icon: IconDashboard,
  },
  {
    label: "Integrations",
    path: "/integrations",
    icon: IconPlugConnected,
  },
  {
    label: "Activity",
    path: "/activity",
    icon: IconActivity,
  },
];

const workspaceItems: NavigationItem[] = [
  {
    label: "Reports",
    path: "/reports",
    icon: IconFileAnalytics,
  },
  {
    label: "Settings",
    path: "/settings",
    icon: IconSettings,
  },
];

function NavigationLink({
  item,
}: {
  item: NavigationItem;
}): ReactElement {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.path}
      end={item.path === "/"}
      className={({ isActive }) =>
        `${styles.navigationItem} ${
          isActive ? styles.navigationItemActive : ""
        }`
      }
      aria-label={item.label}
    >
      <Icon
        className={styles.navigationIcon}
        size={17}
        stroke={1.8}
        aria-hidden="true"
      />

      <span>{item.label}</span>
    </NavLink>
  );
}

export default function Sidebar(): ReactElement {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <div className={styles.brandMark} aria-hidden="true">
          <IconSparkles
            size={20}
            stroke={1.8}
          />
        </div>

        <div className={styles.brandContent}>
          <span className={styles.brandName}>
            PulseLive AI
          </span>

          <span className={styles.brandSubtitle}>
            AI Broadcast Platform
          </span>
        </div>
      </div>

      <nav
        className={styles.navigation}
        aria-label="Primary navigation"
      >
        <div className={styles.navigationGroup}>
          <span className={styles.groupLabel}>
            Platform
          </span>

          <div className={styles.navigationList}>
            {navigationItems.map((item) => (
              <NavigationLink
                key={item.path}
                item={item}
              />
            ))}
          </div>
        </div>

        <div className={styles.navigationGroup}>
          <span className={styles.groupLabel}>
            Workspace
          </span>

          <div className={styles.navigationList}>
            {workspaceItems.map((item) => (
              <NavigationLink
                key={item.path}
                item={item}
              />
            ))}
          </div>
        </div>
      </nav>

      <div className={styles.sidebarFooter}>
        <div className={styles.workspaceCard}>
          <div
            className={styles.workspaceIcon}
            aria-hidden="true"
          >
            <IconAdjustments
              size={17}
              stroke={2}
            />
          </div>

          <div className={styles.workspaceContent}>
            <span className={styles.workspaceTitle}>
              Workspace
            </span>

            <span className={styles.workspaceStatus}>
              Production
            </span>
          </div>

          <span
            className={styles.statusIndicator}
            aria-label="Production active"
          />
        </div>
      </div>
    </aside>
  );
}