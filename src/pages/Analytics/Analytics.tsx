import {
  IconArrowDownRight,
  IconArrowUpRight,
  IconBroadcast,
  IconChartLine,
  IconClock,
  IconEye,
  IconPlayerPlay,
  IconUsers,
} from "@tabler/icons-react";
import type { ReactElement } from "react";

type Metric = {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down";
  description: string;
  icon: ReactElement;
};

const metrics: Metric[] = [
  {
    label: "Total viewers",
    value: "184.6K",
    change: "+18.4%",
    trend: "up",
    description: "vs. previous 30 days",
    icon: <IconEye size={19} stroke={1.9} />,
  },
  {
    label: "Peak concurrent",
    value: "42.8K",
    change: "+12.7%",
    trend: "up",
    description: "highest live audience",
    icon: <IconUsers size={19} stroke={1.9} />,
  },
  {
    label: "Watch time",
    value: "8,426h",
    change: "+24.1%",
    trend: "up",
    description: "total viewing time",
    icon: <IconClock size={19} stroke={1.9} />,
  },
  {
    label: "Broadcasts",
    value: "86",
    change: "-4.2%",
    trend: "down",
    description: "completed this period",
    icon: <IconBroadcast size={19} stroke={1.9} />,
  },
];

const audienceData = [
  { label: "00", value: 34 },
  { label: "04", value: 28 },
  { label: "08", value: 46 },
  { label: "12", value: 58 },
  { label: "16", value: 72 },
  { label: "20", value: 91 },
  { label: "24", value: 64 },
  { label: "28", value: 78 },
  { label: "32", value: 84 },
  { label: "36", value: 69 },
  { label: "40", value: 96 },
  { label: "44", value: 74 },
  { label: "48", value: 88 },
  { label: "52", value: 61 },
  { label: "56", value: 76 },
];

const topBroadcasts = [
  {
    title: "Global Product Launch 2026",
    platform: "YouTube Live",
    viewers: "42.8K",
    watchTime: "1,842h",
    status: "Live",
  },
  {
    title: "AI Infrastructure Deep Dive",
    platform: "LinkedIn Live",
    viewers: "28.4K",
    watchTime: "1,206h",
    status: "Completed",
  },
  {
    title: "Creator Economy Summit",
    platform: "Twitch",
    viewers: "21.7K",
    watchTime: "934h",
    status: "Completed",
  },
  {
    title: "Weekly Product Update",
    platform: "YouTube Live",
    viewers: "18.3K",
    watchTime: "712h",
    status: "Completed",
  },
];

export default function Analytics(): ReactElement {
  const maxValue = Math.max(
    ...audienceData.map((item) => item.value),
  );

  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        padding: "32px",
      }}
    >
      <header
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "24px",
        }}
      >
        <div>
          <span
            style={{
              color: "#7c8494",
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            Broadcast intelligence
          </span>

          <h1
            style={{
              margin: "6px 0 0",
              color: "#161922",
              fontSize: "28px",
              fontWeight: 750,
              lineHeight: 1.2,
            }}
          >
            Analytics
          </h1>

          <p
            style={{
              maxWidth: "620px",
              margin: "8px 0 0",
              color: "#737b8c",
              fontSize: "13px",
              lineHeight: 1.6,
            }}
          >
            Understand audience behavior, broadcast performance,
            and workspace growth from one analytics view.
          </p>
        </div>

        <button
          type="button"
          style={{
            height: "40px",
            padding: "0 14px",
            border: "1px solid #dfe3ea",
            borderRadius: "9px",
            background: "#ffffff",
            color: "#303744",
            fontSize: "12px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Last 30 days
        </button>
      </header>

      <section
        aria-label="Analytics overview"
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(4, minmax(0, 1fr))",
          gap: "16px",
        }}
      >
        {metrics.map((metric) => (
          <article
            key={metric.label}
            style={{
              padding: "20px",
              border: "1px solid #e5e8ee",
              borderRadius: "14px",
              background: "#ffffff",
              boxShadow:
                "0 2px 8px rgba(22, 25, 34, 0.035)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  display: "grid",
                  width: "36px",
                  height: "36px",
                  placeItems: "center",
                  borderRadius: "10px",
                  background: "#f1efff",
                  color: "#635bff",
                }}
              >
                {metric.icon}
              </span>

              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "3px",
                  color:
                    metric.trend === "up"
                      ? "#16845b"
                      : "#b65b55",
                  fontSize: "11px",
                  fontWeight: 700,
                }}
              >
                {metric.trend === "up" ? (
                  <IconArrowUpRight
                    size={14}
                    stroke={2}
                  />
                ) : (
                  <IconArrowDownRight
                    size={14}
                    stroke={2}
                  />
                )}

                {metric.change}
              </span>
            </div>

            <div
              style={{
                marginTop: "18px",
                color: "#7a8291",
                fontSize: "11px",
                fontWeight: 600,
              }}
            >
              {metric.label}
            </div>

            <div
              style={{
                marginTop: "4px",
                color: "#161922",
                fontSize: "24px",
                fontWeight: 750,
                lineHeight: 1.2,
              }}
            >
              {metric.value}
            </div>

            <div
              style={{
                marginTop: "5px",
                color: "#949baa",
                fontSize: "10px",
              }}
            >
              {metric.description}
            </div>
          </article>
        ))}
      </section>

      <section
        style={{
          display: "grid",
          gridTemplateColumns:
            "minmax(0, 1.65fr) minmax(300px, 0.85fr)",
          gap: "16px",
        }}
      >
        <article
          style={{
            minWidth: 0,
            padding: "22px",
            border: "1px solid #e5e8ee",
            borderRadius: "14px",
            background: "#ffffff",
            boxShadow:
              "0 2px 8px rgba(22, 25, 34, 0.035)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: "16px",
            }}
          >
            <div>
              <h2
                style={{
                  margin: 0,
                  color: "#20242e",
                  fontSize: "15px",
                  fontWeight: 700,
                }}
              >
                Audience overview
              </h2>

              <p
                style={{
                  margin: "5px 0 0",
                  color: "#858c9a",
                  fontSize: "11px",
                }}
              >
                Concurrent viewers across your broadcasts
              </p>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                color: "#635bff",
                fontSize: "10px",
                fontWeight: 700,
              }}
            >
              <IconChartLine size={15} />
              Live audience trend
            </div>
          </div>

          <div
            style={{
              display: "flex",
              height: "230px",
              alignItems: "flex-end",
              gap: "10px",
              marginTop: "28px",
              padding:
                "0 4px 26px",
              borderBottom: "1px solid #edf0f4",
            }}
          >
            {audienceData.map((item) => (
              <div
                key={item.label}
                style={{
                  position: "relative",
                  display: "flex",
                  height: "100%",
                  flex: 1,
                  alignItems: "flex-end",
                  justifyContent: "center",
                }}
              >
                <span
                  style={{
                    width: "100%",
                    maxWidth: "18px",
                    height: `${(item.value / maxValue) * 100}%`,
                    minHeight: "8px",
                    borderRadius: "5px 5px 2px 2px",
                    background:
                      "linear-gradient(180deg, #756cff 0%, #635bff 100%)",
                    opacity:
                      item.value === maxValue ? 1 : 0.72,
                  }}
                />

                <span
                  style={{
                    position: "absolute",
                    bottom: "-22px",
                    color: "#9aa1ae",
                    fontSize: "9px",
                  }}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "7px",
              marginTop: "16px",
              color: "#7f8795",
              fontSize: "10px",
            }}
          >
            <IconPlayerPlay size={13} />
            Peak audience reached 42.8K viewers
          </div>
        </article>

        <article
          style={{
            minWidth: 0,
            padding: "22px",
            border: "1px solid #e5e8ee",
            borderRadius: "14px",
            background: "#ffffff",
            boxShadow:
              "0 2px 8px rgba(22, 25, 34, 0.035)",
          }}
        >
          <div>
            <h2
              style={{
                margin: 0,
                color: "#20242e",
                fontSize: "15px",
                fontWeight: 700,
              }}
            >
              Audience sources
            </h2>

            <p
              style={{
                margin: "5px 0 0",
                color: "#858c9a",
                fontSize: "11px",
              }}
            >
              Where viewers are discovering broadcasts
            </p>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              marginTop: "30px",
            }}
          >
            {[
              ["Direct", "46%", 46],
              ["Search", "27%", 27],
              ["Social", "18%", 18],
              ["Referrals", "9%", 9],
            ].map(([label, percentage, width]) => (
              <div key={label as string}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "7px",
                  }}
                >
                  <span
                    style={{
                      color: "#555d6c",
                      fontSize: "11px",
                      fontWeight: 600,
                    }}
                  >
                    {label}
                  </span>

                  <span
                    style={{
                      color: "#242934",
                      fontSize: "11px",
                      fontWeight: 700,
                    }}
                  >
                    {percentage}
                  </span>
                </div>

                <div
                  style={{
                    height: "6px",
                    overflow: "hidden",
                    borderRadius: "999px",
                    background: "#eef0f5",
                  }}
                >
                  <div
                    style={{
                      width: `${width}%`,
                      height: "100%",
                      borderRadius: "999px",
                      background: "#635bff",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section
        style={{
          padding: "22px",
          border: "1px solid #e5e8ee",
          borderRadius: "14px",
          background: "#ffffff",
          boxShadow:
            "0 2px 8px rgba(22, 25, 34, 0.035)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: "16px",
          }}
        >
          <div>
            <h2
              style={{
                margin: 0,
                color: "#20242e",
                fontSize: "15px",
                fontWeight: 700,
              }}
            >
              Top broadcasts
            </h2>

            <p
              style={{
                margin: "5px 0 0",
                color: "#858c9a",
                fontSize: "11px",
              }}
            >
              Highest-performing broadcasts in the selected
              period.
            </p>
          </div>

          <button
            type="button"
            style={{
              border: 0,
              background: "transparent",
              color: "#635bff",
              fontSize: "11px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            View all
          </button>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: "20px",
          }}
        >
          {topBroadcasts.map((broadcast) => (
            <article
              key={broadcast.title}
              style={{
                display: "grid",
                gridTemplateColumns:
                  "minmax(220px, 1.6fr) 1fr 0.8fr 0.8fr auto",
                alignItems: "center",
                gap: "18px",
                minHeight: "62px",
                borderTop: "1px solid #edf0f4",
              }}
            >
              <div>
                <strong
                  style={{
                    display: "block",
                    color: "#2a2f3a",
                    fontSize: "11px",
                    fontWeight: 700,
                  }}
                >
                  {broadcast.title}
                </strong>

                <span
                  style={{
                    display: "block",
                    marginTop: "4px",
                    color: "#9198a5",
                    fontSize: "10px",
                  }}
                >
                  {broadcast.platform}
                </span>
              </div>

              <div>
                <span
                  style={{
                    display: "block",
                    color: "#9299a6",
                    fontSize: "9px",
                  }}
                >
                  Viewers
                </span>

                <strong
                  style={{
                    display: "block",
                    marginTop: "3px",
                    color: "#303541",
                    fontSize: "11px",
                  }}
                >
                  {broadcast.viewers}
                </strong>
              </div>

              <div>
                <span
                  style={{
                    display: "block",
                    color: "#9299a6",
                    fontSize: "9px",
                  }}
                >
                  Watch time
                </span>

                <strong
                  style={{
                    display: "block",
                    marginTop: "3px",
                    color: "#303541",
                    fontSize: "11px",
                  }}
                >
                  {broadcast.watchTime}
                </strong>
              </div>

              <span
                style={{
                  width: "fit-content",
                  padding: "5px 8px",
                  borderRadius: "999px",
                  background:
                    broadcast.status === "Live"
                      ? "#eaf8f2"
                      : "#f0f1f5",
                  color:
                    broadcast.status === "Live"
                      ? "#16845b"
                      : "#727987",
                  fontSize: "9px",
                  fontWeight: 700,
                }}
              >
                {broadcast.status}
              </span>

              <IconArrowUpRight
                size={16}
                stroke={1.8}
                color="#9aa1ae"
              />
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}