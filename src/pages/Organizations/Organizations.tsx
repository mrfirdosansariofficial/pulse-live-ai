import {
  IconBuilding,
  IconChevronDown,
  IconCircleCheck,
  IconClock,
  IconDots,
  IconPlus,
  IconSearch,
  IconUsers,
} from "@tabler/icons-react";
import { useMemo, useState, type ReactElement } from "react";

import styles from "./Organizations.module.css";

type OrganizationStatus = "Active" | "Pending";

type Organization = {
  id: number;
  name: string;
  owner: string;
  members: number;
  broadcasts: number;
  status: OrganizationStatus;
  updated: string;
};

const organizations: Organization[] = [
  {
    id: 1,
    name: "PulseLive Production",
    owner: "Mr Firdos",
    members: 18,
    broadcasts: 124,
    status: "Active",
    updated: "2 min ago",
  },
  {
    id: 2,
    name: "Global Media Network",
    owner: "Sarah Mitchell",
    members: 42,
    broadcasts: 86,
    status: "Active",
    updated: "18 min ago",
  },
  {
    id: 3,
    name: "Creator Operations",
    owner: "Daniel Carter",
    members: 27,
    broadcasts: 64,
    status: "Active",
    updated: "1 hour ago",
  },
  {
    id: 4,
    name: "Enterprise Streaming",
    owner: "Alex Morgan",
    members: 56,
    broadcasts: 38,
    status: "Pending",
    updated: "3 hours ago",
  },
  {
    id: 5,
    name: "Product Media",
    owner: "Emily Johnson",
    members: 14,
    broadcasts: 21,
    status: "Active",
    updated: "Yesterday",
  },
];

const tabs: Array<"All" | OrganizationStatus> = [
  "All",
  "Active",
  "Pending",
];

export default function Organizations(): ReactElement {
  const [activeTab, setActiveTab] =
    useState<(typeof tabs)[number]>("All");
  const [search, setSearch] = useState("");

  const filteredOrganizations = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return organizations.filter((organization) => {
      const matchesTab =
        activeTab === "All" ||
        organization.status === activeTab;

      const matchesSearch =
        normalizedSearch.length === 0 ||
        organization.name
          .toLowerCase()
          .includes(normalizedSearch) ||
        organization.owner
          .toLowerCase()
          .includes(normalizedSearch);

      return matchesTab && matchesSearch;
    });
  }, [activeTab, search]);

  return (
    <main className={styles.page}>
      <header className={styles.pageHeader}>
        <div className={styles.pageHeaderContent}>
          <span className={styles.eyebrow}>
            Workspace management
          </span>

          <h1 className={styles.title}>Organizations</h1>

          <p className={styles.subtitle}>
            Manage organizations, members, access, and broadcast
            operations from one workspace.
          </p>
        </div>

        <button
          type="button"
          className={styles.createButton}
        >
          <IconPlus size={17} stroke={2} aria-hidden="true" />
          Create Organization
        </button>
      </header>

      <section
        className={styles.summaryGrid}
        aria-label="Organization summary"
      >
        <article className={styles.summaryCard}>
          <span>Organizations</span>
          <strong className={styles.summaryValue}>12</strong>
          <span className={styles.summaryMeta}>
            Total workspaces
          </span>
        </article>

        <article className={styles.summaryCard}>
          <span>Active members</span>
          <strong className={styles.summaryValue}>157</strong>
          <span className={styles.summaryMeta}>
            Across all organizations
          </span>
        </article>

        <article className={styles.summaryCard}>
          <span>Active broadcasts</span>
          <strong className={styles.summaryValue}>24</strong>
          <span className={styles.summaryMeta}>
            Current live operations
          </span>
        </article>

        <article className={styles.summaryCard}>
          <span>Pending access</span>
          <strong className={styles.summaryValue}>3</strong>
          <span className={styles.summaryMeta}>
            Requests awaiting review
          </span>
        </article>
      </section>

      <section
        className={styles.toolbar}
        aria-label="Organization filters"
      >
        <div
          className={styles.tabs}
          role="tablist"
          aria-label="Organization status"
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              className={`${styles.tab} ${
                activeTab === tab ? styles.activeTab : ""
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className={styles.toolbarActions}>
          <label className={styles.search}>
            <IconSearch size={16} aria-hidden="true" />

            <input
              type="search"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search organizations..."
              aria-label="Search organizations"
            />
          </label>

          <button
            type="button"
            className={styles.filterButton}
          >
            <IconChevronDown size={15} aria-hidden="true" />
            Filter
          </button>
        </div>
      </section>

      <section
        className={styles.directoryCard}
        aria-label="Organizations"
      >
        <div className={styles.directoryHeader}>
          <div>
            <h2 className={styles.sectionTitle}>
              Organization directory
            </h2>

            <p className={styles.sectionDescription}>
              Organizations and their current workspace
              activity.
            </p>
          </div>

          <span className={styles.organizationCount}>
            {filteredOrganizations.length} organizations
          </span>
        </div>

        <div className={styles.organizationList}>
          {filteredOrganizations.length > 0 ? (
            filteredOrganizations.map((organization) => (
              <article
                key={organization.id}
                className={styles.organizationRow}
              >
                <div className={styles.organizationIdentity}>
                  <div
                    className={styles.organizationIcon}
                    aria-hidden="true"
                  >
                    <IconBuilding
                      size={18}
                      stroke={1.8}
                    />
                  </div>

                  <div className={styles.organizationInfo}>
                    <h3 className={styles.organizationName}>
                      {organization.name}
                    </h3>

                    <p className={styles.organizationOwner}>
                      Owner: {organization.owner}
                    </p>
                  </div>
                </div>

                <div className={styles.organizationMeta}>
                  <IconUsers
                    size={15}
                    stroke={1.8}
                    aria-hidden="true"
                  />

                  <span>
                    {organization.members} members
                  </span>
                </div>

                <div className={styles.organizationMeta}>
                  <IconCircleCheck
                    size={15}
                    stroke={1.8}
                    aria-hidden="true"
                  />

                  <span>
                    {organization.broadcasts} broadcasts
                  </span>
                </div>

                <span
                  className={`${styles.statusBadge} ${
                    organization.status === "Active"
                      ? styles.statusActive
                      : styles.statusPending
                  }`}
                >
                  {organization.status === "Active" ? (
                    <IconCircleCheck
                      size={13}
                      stroke={2}
                      aria-hidden="true"
                    />
                  ) : (
                    <IconClock
                      size={13}
                      stroke={2}
                      aria-hidden="true"
                    />
                  )}

                  {organization.status}
                </span>

                <span className={styles.organizationUpdated}>
                  {organization.updated}
                </span>

                <button
                  type="button"
                  className={styles.moreButton}
                  aria-label={`More options for ${organization.name}`}
                >
                  <IconDots size={18} aria-hidden="true" />
                </button>
              </article>
            ))
          ) : (
            <div className={styles.emptyState}>
              <div
                className={styles.emptyIcon}
                aria-hidden="true"
              >
                <IconBuilding size={20} />
              </div>

              <h3>No organizations found</h3>

              <p>
                Try changing your search or selecting a
                different status.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}