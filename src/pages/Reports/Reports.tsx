import {
  IconArrowDown,
  IconArrowUp,
  IconBroadcast,
  IconCalendar,
  IconChartBar,
  IconChevronRight,
  IconClock,
  IconDownload,
  IconFileAnalytics,
  IconFilter,
  IconSparkles,
  IconTrendingUp,
} from "@tabler/icons-react";
import { useMemo, useState, type ReactElement } from "react";

import styles from "./Reports.module.css";

type ReportPeriod = "7D" | "30D" | "90D" | "12M";

type Report = {
  id: number;
  name: string;
  description: string;
  type: string;
  period: string;
  generated: string;
  status: "Ready" | "Processing";
};

const reports: Report[] = [
  {
    id: 1,
    name: "Broadcast Performance Report",
    description:
      "Detailed overview of broadcast reach, watch time, engagement, and streaming performance.",
    type: "Broadcast",
    period: "Last 30 days",
    generated: "Today, 01:18 AM",
    status: "Ready",
  },
  {
    id: 2,
    name: "Audience Intelligence Report",
    description:
      "Audience growth, retention, engagement patterns, and key viewer behavior signals.",
    type: "Audience",
    period: "Last 30 days",
    generated: "Today, 12:42 AM",
    status: "Ready",
  },
  {
    id: 3,
    name: "AI Operations Report",
    description:
      "AI workflow activity, optimization actions, moderation events, and automation impact.",
    type: "AI",
    period: "Last 30 days",
    generated: "Yesterday, 11:35 PM",
    status: "Ready",
  },
  {
    id: 4,
    name: "Streaming Health Report",
    description:
      "Streaming stability, bitrate, latency, errors, and destination health metrics.",
    type: "Infrastructure",
    period: "Last 7 days",
    generated: "Yesterday, 08:20 PM",
    status: "Ready",
  },
  {
    id: 5,
    name: "Workspace Activity Report",
    description:
      "Summary of workspace events, user actions, system events, and operational activity.",
    type: "Activity",
    period: "Last 90 days",
    generated: "2 days ago",
    status: "Ready",
  },
  {
    id: 6,
    name: "Executive Performance Brief",
    description:
      "High-level business and platform performance summary designed for executive review.",
    type: "Executive",
    period: "Last 12 months",
    generated: "Processing",
    status: "Processing",
  },
];

const periods: ReportPeriod[] = [
  "7D",
  "30D",
  "90D",
  "12M",
];

const trendHeights = [
  "42%",
  "55%",
  "48%",
  "67%",
  "61%",
  "76%",
  "70%",
  "84%",
  "78%",
  "91%",
  "86%",
  "96%",
];

export default function Reports(): ReactElement {
  const [activePeriod, setActivePeriod] =
    useState<ReportPeriod>("30D");

  const [activeReportType, setActiveReportType] =
    useState("All");

  const reportTypes = useMemo(
    () => [
      "All",
      ...Array.from(
        new Set(reports.map((report) => report.type)),
      ),
    ],
    [],
  );

  const filteredReports = useMemo(() => {
    if (activeReportType === "All") {
      return reports;
    }

    return reports.filter(
      (report) => report.type === activeReportType,
    );
  }, [activeReportType]);

  const trendValue =
    activePeriod === "7D"
      ? "+8.4%"
      : activePeriod === "30D"
        ? "+18.6%"
        : activePeriod === "90D"
          ? "+27.3%"
          : "+41.8%";

  return (
    <main className={styles.page}>
      <header className={styles.pageHeader}>
        <div className={styles.pageHeaderContent}>
          <span className={styles.eyebrow}>
            Workspace intelligence
          </span>

          <h1 className={styles.title}>Reports</h1>

          <p className={styles.subtitle}>
            Generate, review, and export performance reports
            across your PulseLive workspace.
          </p>
        </div>

        <div className={styles.headerActions}>
          <button
            type="button"
            className={styles.secondaryButton}
          >
            <IconCalendar
              size={16}
              stroke={1.8}
              aria-hidden="true"
            />
            Custom range
          </button>

          <button
            type="button"
            className={styles.primaryButton}
          >
            <IconDownload
              size={16}
              stroke={1.8}
              aria-hidden="true"
            />
            Export report
          </button>
        </div>
      </header>

      <section
        className={styles.summaryGrid}
        aria-label="Report summary"
      >
        <article className={styles.summaryCard}>
          <div className={styles.summaryIcon}>
            <IconChartBar
              size={18}
              stroke={1.8}
              aria-hidden="true"
            />
          </div>

          <span className={styles.summaryLabel}>
            Total watch time
          </span>

          <strong className={styles.summaryValue}>
            1.84M
          </strong>

          <small className={styles.summaryChange}>
            <IconArrowUp size={12} stroke={2} />
            18.6% vs previous period
          </small>
        </article>

        <article className={styles.summaryCard}>
          <div className={styles.summaryIcon}>
            <IconBroadcast
              size={18}
              stroke={1.8}
              aria-hidden="true"
            />
          </div>

          <span className={styles.summaryLabel}>
            Total broadcasts
          </span>

          <strong className={styles.summaryValue}>
            284
          </strong>

          <small className={styles.summaryChange}>
            <IconArrowUp size={12} stroke={2} />
            12.4% vs previous period
          </small>
        </article>

        <article className={styles.summaryCard}>
          <div className={styles.summaryIcon}>
            <IconTrendingUp
              size={18}
              stroke={1.8}
              aria-hidden="true"
            />
          </div>

          <span className={styles.summaryLabel}>
            Average engagement
          </span>

          <strong className={styles.summaryValue}>
            72.8%
          </strong>

          <small className={styles.summaryChange}>
            <IconArrowUp size={12} stroke={2} />
            8.2% vs previous period
          </small>
        </article>

        <article className={styles.summaryCard}>
          <div className={styles.summaryIcon}>
            <IconSparkles
              size={18}
              stroke={1.8}
              aria-hidden="true"
            />
          </div>

          <span className={styles.summaryLabel}>
            AI impact score
          </span>

          <strong className={styles.summaryValue}>
            91.4
          </strong>

          <small className={styles.summaryChange}>
            <IconArrowUp size={12} stroke={2} />
            14.7% vs previous period
          </small>
        </article>
      </section>

      <section
        className={styles.performanceCard}
        aria-label="Performance overview"
      >
        <div className={styles.cardHeader}>
          <div>
            <h2 className={styles.cardTitle}>
              Performance overview
            </h2>

            <p className={styles.cardDescription}>
              Workspace performance trends for the selected
              reporting period.
            </p>
          </div>

          <div className={styles.periodControls}>
            {periods.map((period) => (
              <button
                key={period}
                type="button"
                aria-pressed={activePeriod === period}
                className={`${styles.periodButton} ${
                  activePeriod === period
                    ? styles.activePeriod
                    : ""
                }`}
                onClick={() => setActivePeriod(period)}
              >
                {period}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.performanceMetrics}>
          <div className={styles.performanceMetric}>
            <span className={styles.metricLabel}>
              Watch time
            </span>

            <strong className={styles.metricValue}>
              1.84M min
            </strong>
          </div>

          <div className={styles.performanceMetric}>
            <span className={styles.metricLabel}>
              Engagement
            </span>

            <strong className={styles.metricValue}>
              72.8%
            </strong>
          </div>

          <div className={styles.performanceMetric}>
            <span className={styles.metricLabel}>
              Avg. viewers
            </span>

            <strong className={styles.metricValue}>
              8.42K
            </strong>
          </div>

          <div className={styles.performanceMetric}>
            <span className={styles.metricLabel}>
              Peak viewers
            </span>

            <strong className={styles.metricValue}>
              42.6K
            </strong>
          </div>
        </div>

        <div className={styles.performanceTrend}>
          <div className={styles.trendHeader}>
            <span>Performance trend</span>

            <strong>{trendValue}</strong>
          </div>

          <div
            className={styles.trendChart}
            aria-label="Performance trend visualization"
          >
            {trendHeights.map((height, index) => (
              <div
                key={index}
                className={styles.trendBar}
                style={
                  {
                    "--bar-height": height,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
        </div>
      </section>

      <section
        className={styles.reportsCard}
        aria-label="Reports library"
      >
        <div className={styles.cardHeader}>
          <div>
            <h2 className={styles.cardTitle}>
              Reports library
            </h2>

            <p className={styles.cardDescription}>
              Ready-to-use reports generated from your
              workspace data.
            </p>
          </div>

          <button
            type="button"
            className={styles.filterButton}
          >
            <IconFilter
              size={15}
              stroke={1.8}
              aria-hidden="true"
            />
            Filters
          </button>
        </div>

        <div className={styles.reportsToolbar}>
          <div
            className={styles.reportFilters}
            role="tablist"
            aria-label="Report type"
          >
            {reportTypes.map((type) => (
              <button
                key={type}
                type="button"
                role="tab"
                aria-selected={
                  activeReportType === type
                }
                className={`${styles.filterButton} ${
                  activeReportType === type
                    ? styles.activeFilter
                    : ""
                }`}
                onClick={() =>
                  setActiveReportType(type)
                }
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.reportsList}>
          {filteredReports.map((report) => (
            <article
              key={report.id}
              className={styles.reportRow}
            >
              <div
                className={styles.reportIcon}
                aria-hidden="true"
              >
                <IconFileAnalytics
                  size={20}
                  stroke={1.8}
                />
              </div>

              <div className={styles.reportInfo}>
                <div className={styles.reportTitleRow}>
                  <h3 className={styles.reportName}>
                    {report.name}
                  </h3>

                  <span className={styles.reportType}>
                    {report.type}
                  </span>
                </div>

                <p className={styles.reportDescription}>
                  {report.description}
                </p>

                <div className={styles.reportMeta}>
                  <span>
                    <IconClock
                      size={12}
                      stroke={1.8}
                      aria-hidden="true"
                    />
                    {report.period}
                  </span>

                  <span>
                    Generated {report.generated}
                  </span>
                </div>
              </div>

              <span
                className={`${styles.reportStatus} ${
                  report.status === "Processing"
                    ? styles.processingStatus
                    : ""
                }`}
              >
                {report.status}
              </span>

              <button
                type="button"
                className={styles.reportAction}
                aria-label={`Open ${report.name}`}
              >
                <IconChevronRight
                  size={17}
                  stroke={1.8}
                  aria-hidden="true"
                />
              </button>
            </article>
          ))}
        </div>
      </section>

      <section
        className={styles.insightCard}
        aria-label="AI report insights"
      >
        <div
          className={styles.insightIcon}
          aria-hidden="true"
        >
          <IconSparkles size={21} stroke={1.8} />
        </div>

        <div className={styles.insightContent}>
          <h2 className={styles.insightTitle}>
            AI-generated insights
          </h2>

          <p className={styles.insightDescription}>
            Your broadcasts are showing stronger audience
            retention and engagement compared with the
            previous reporting period. AI optimization
            workflows contributed to improved streaming
            consistency and audience performance.
          </p>
        </div>

        <button
          type="button"
          className={styles.insightButton}
        >
          View AI analysis
          <IconChevronRight
            size={15}
            stroke={1.8}
            aria-hidden="true"
          />
        </button>
      </section>

      <section
        className={styles.comparisonCard}
        aria-label="Report comparison"
      >
        <div className={styles.cardHeader}>
          <div>
            <h2 className={styles.cardTitle}>
              Period comparison
            </h2>

            <p className={styles.cardDescription}>
              Key performance changes compared with the
              previous reporting period.
            </p>
          </div>
        </div>

        <div className={styles.comparisonGrid}>
          <article className={styles.comparisonItem}>
            <span className={styles.comparisonLabel}>
              Audience growth
            </span>

            <strong className={styles.comparisonValue}>
              +24.8%
            </strong>

            <small className={styles.comparisonChange}>
              <IconArrowUp size={11} stroke={2} />
              Positive trend
            </small>
          </article>

          <article className={styles.comparisonItem}>
            <span className={styles.comparisonLabel}>
              Viewer retention
            </span>

            <strong className={styles.comparisonValue}>
              +11.6%
            </strong>

            <small className={styles.comparisonChange}>
              <IconArrowUp size={11} stroke={2} />
              Positive trend
            </small>
          </article>

          <article className={styles.comparisonItem}>
            <span className={styles.comparisonLabel}>
              Streaming errors
            </span>

            <strong className={styles.comparisonValue}>
              -18.2%
            </strong>

            <small className={styles.comparisonChange}>
              <IconArrowDown size={11} stroke={2} />
              Improvement
            </small>
          </article>

          <article className={styles.comparisonItem}>
            <span className={styles.comparisonLabel}>
              AI automation
            </span>

            <strong className={styles.comparisonValue}>
              +36.4%
            </strong>

            <small className={styles.comparisonChange}>
              <IconArrowUp size={11} stroke={2} />
              Increased usage
            </small>
          </article>
        </div>
      </section>
    </main>
  );
}