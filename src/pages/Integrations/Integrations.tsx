import {
  IconBrandDiscord,
  IconBrandFacebook,
  IconBrandLinkedin,
  IconBrandYoutube,
  IconCheck,
  IconChevronRight,
  IconCloud,
  IconCode,
  IconDots,
  IconPlus,
  IconRadio,
  IconSettings,
  IconSparkles,
  IconWorld,
} from "@tabler/icons-react";
import { useMemo, useState, type ReactElement } from "react";

import styles from "./Integrations.module.css";

type IntegrationStatus = "Connected" | "Available";

type Integration = {
  id: number;
  name: string;
  description: string;
  category: string;
  status: IntegrationStatus;
};

const integrations: Integration[] = [
  {
    id: 1,
    name: "YouTube Live",
    description:
      "Stream broadcasts directly to your YouTube channel.",
    category: "Streaming",
    status: "Connected",
  },
  {
    id: 2,
    name: "LinkedIn Live",
    description:
      "Publish professional live broadcasts to LinkedIn.",
    category: "Streaming",
    status: "Connected",
  },
  {
    id: 3,
    name: "Facebook Live",
    description:
      "Broadcast live content to Facebook pages and profiles.",
    category: "Streaming",
    status: "Available",
  },
  {
    id: 4,
    name: "Discord",
    description:
      "Connect community channels and broadcast notifications.",
    category: "Community",
    status: "Available",
  },
  {
    id: 5,
    name: "Custom RTMP",
    description:
      "Connect any compatible RTMP destination to your workspace.",
    category: "Streaming",
    status: "Connected",
  },
  {
    id: 6,
    name: "AI Webhooks",
    description:
      "Connect external automation workflows to PulseLive AI.",
    category: "Automation",
    status: "Available",
  },
];

const categories = [
  "All",
  "Streaming",
  "Community",
  "Automation",
];

export default function Integrations(): ReactElement {
  const [activeCategory, setActiveCategory] =
    useState("All");

  const filteredIntegrations = useMemo(() => {
    if (activeCategory === "All") {
      return integrations;
    }

    return integrations.filter(
      (integration) =>
        integration.category === activeCategory,
    );
  }, [activeCategory]);

  const getIntegrationIcon = (
    name: Integration["name"],
  ): ReactElement => {
    switch (name) {
      case "YouTube Live":
        return (
          <IconBrandYoutube size={21} stroke={1.8} />
        );

      case "LinkedIn Live":
        return (
          <IconBrandLinkedin size={21} stroke={1.8} />
        );

      case "Facebook Live":
        return (
          <IconBrandFacebook size={21} stroke={1.8} />
        );

      case "Discord":
        return (
          <IconBrandDiscord size={21} stroke={1.8} />
        );

      case "Custom RTMP":
        return <IconRadio size={21} stroke={1.8} />;

      case "AI Webhooks":
        return <IconSparkles size={21} stroke={1.8} />;

      default:
        return <IconWorld size={21} stroke={1.8} />;
    }
  };

  return (
    <main className={styles.page}>
      <header className={styles.pageHeader}>
        <div className={styles.pageHeaderContent}>
          <span className={styles.eyebrow}>
            Connected services
          </span>

          <h1 className={styles.title}>Integrations</h1>

          <p className={styles.subtitle}>
            Connect streaming platforms, community services,
            and automation tools to your PulseLive workspace.
          </p>
        </div>

        <button
          type="button"
          className={styles.primaryButton}
        >
          <IconPlus size={17} stroke={2} aria-hidden="true" />
          Add Integration
        </button>
      </header>

      <section
        className={styles.summaryGrid}
        aria-label="Integration summary"
      >
        <article className={styles.summaryCard}>
          <span className={styles.summaryLabel}>
            Connected
          </span>

          <strong className={styles.summaryValue}>3</strong>

          <span className={styles.summaryMeta}>
            Active integrations
          </span>
        </article>

        <article className={styles.summaryCard}>
          <span className={styles.summaryLabel}>
            Available
          </span>

          <strong className={styles.summaryValue}>8</strong>

          <span className={styles.summaryMeta}>
            Ready to connect
          </span>
        </article>

        <article className={styles.summaryCard}>
          <span className={styles.summaryLabel}>
            Streaming
          </span>

          <strong className={styles.summaryValue}>5</strong>

          <span className={styles.summaryMeta}>
            Supported destinations
          </span>
        </article>

        <article className={styles.summaryCard}>
          <span className={styles.summaryLabel}>
            Automation
          </span>

          <strong className={styles.summaryValue}>6</strong>

          <span className={styles.summaryMeta}>
            Active workflows
          </span>
        </article>
      </section>

      <section
        className={styles.filterBar}
        aria-label="Integration filters"
      >
        <div
          className={styles.tabs}
          role="tablist"
          aria-label="Integration category"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={
                activeCategory === category
              }
              className={`${styles.tab} ${
                activeCategory === category
                  ? styles.activeTab
                  : ""
              }`}
              onClick={() =>
                setActiveCategory(category)
              }
            >
              {category}
            </button>
          ))}
        </div>

        <button
          type="button"
          className={styles.manageButton}
        >
          <IconSettings
            size={15}
            stroke={1.8}
            aria-hidden="true"
          />
          Manage connections
        </button>
      </section>

      <section
        className={styles.integrationCard}
        aria-label="Integration directory"
      >
        <div className={styles.sectionHeader}>
          <div>
            <h2 className={styles.sectionTitle}>
              Connected services
            </h2>

            <p className={styles.sectionDescription}>
              Manage the platforms and services available to
              your broadcast workspace.
            </p>
          </div>

          <span className={styles.integrationCount}>
            {filteredIntegrations.length} integrations
          </span>
        </div>

        <div className={styles.integrationList}>
          {filteredIntegrations.map((integration) => (
            <article
              key={integration.id}
              className={styles.integrationRow}
            >
              <div
                className={styles.integrationIcon}
                aria-hidden="true"
              >
                {getIntegrationIcon(integration.name)}
              </div>

              <div className={styles.integrationInfo}>
                <h3 className={styles.integrationName}>
                  {integration.name}
                </h3>

                <p className={styles.integrationDescription}>
                  {integration.description}
                </p>

                <span className={styles.categoryBadge}>
                  {integration.category}
                </span>
              </div>

              <span
                className={`${styles.statusBadge} ${
                  integration.status === "Connected"
                    ? styles.statusConnected
                    : styles.statusAvailable
                }`}
              >
                {integration.status === "Connected" && (
                  <IconCheck
                    size={13}
                    stroke={2}
                    aria-hidden="true"
                  />
                )}

                {integration.status}
              </span>

              <button
                type="button"
                className={styles.actionButton}
              >
                {integration.status === "Connected"
                  ? "Manage"
                  : "Connect"}

                <IconChevronRight
                  size={15}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                className={styles.moreButton}
                aria-label={`More options for ${integration.name}`}
              >
                <IconDots
                  size={18}
                  aria-hidden="true"
                />
              </button>
            </article>
          ))}
        </div>
      </section>

      <section
        className={styles.developerCard}
        aria-label="Developer integrations"
      >
        <div className={styles.developerContent}>
          <div
            className={styles.developerIcon}
            aria-hidden="true"
          >
            <IconCode size={20} stroke={1.8} />
          </div>

          <div className={styles.developerInfo}>
            <h2 className={styles.developerTitle}>
              Build with PulseLive
            </h2>

            <p className={styles.developerDescription}>
              Use webhooks and developer integrations to
              connect your own systems and automate broadcast
              operations.
            </p>
          </div>

          <button
            type="button"
            className={styles.developerButton}
          >
            <IconCloud
              size={16}
              stroke={1.8}
              aria-hidden="true"
            />
            Developer settings
          </button>
        </div>
      </section>
    </main>
  );
}