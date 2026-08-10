import {
  IconArrowLeft,
  IconBroadcast,
  IconCalendarEvent,
  IconChevronDown,
  IconClock,
  IconSparkles,
  IconTemplate,
  IconVideo,
  IconX,
} from "@tabler/icons-react";

import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  useState,
  type FormEvent,
  type ReactElement,
} from "react";

import styles from "./CreateBroadcast.module.css";

/* ============================================================================
 * TYPES
 * ========================================================================== */

type BroadcastStatus =
  | "Live"
  | "Scheduled"
  | "Draft"
  | "Paused"
  | "Completed";

type BroadcastForm = {
  title: string;
  description: string;
  platform: string;
  category: string;
  visibility: string;
  scheduledDate: string;
  scheduledTime: string;
};

type MarketplaceTemplate = {
  id: string;
  name: string;
  description: string;
  category: string;
  author: string;
  tags: string[];
  icon:
    | "ai"
    | "dashboard"
    | "commerce"
    | "business"
    | "marketing"
    | "social";
};

type CreateBroadcastLocationState = {
  source?: string;
  template?: MarketplaceTemplate;
};

type StoredBroadcast = {
  id: string;
  title: string;
  description: string;
  platform: string;
  category: string;
  visibility: string;
  scheduledDate: string;
  scheduledTime: string;
  aiEnabled: boolean;
  status: BroadcastStatus;
  isLive: boolean;
  startedAt: string | null;
  createdAt: string;
  source: "marketplace" | "manual";
  template: MarketplaceTemplate | null;
};

/* ============================================================================
 * INITIAL FORM
 * ========================================================================== */

const initialForm: BroadcastForm = {
  title: "",
  description: "",
  platform: "YouTube Live",
  category: "Product Launch",
  visibility: "Public",
  scheduledDate: "",
  scheduledTime: "",
};

/* ============================================================================
 * OPTIONS
 * ========================================================================== */

const platforms = [
  "YouTube Live",
  "Twitch",
  "LinkedIn Live",
  "Custom RTMP",
];

const categories = [
  "Product Launch",
  "Webinar",
  "Conference",
  "Town Hall",
  "Creator Event",
];

const visibilityOptions = [
  "Public",
  "Unlisted",
  "Private",
];

const aiFeatures = [
  "Automatic scene optimization",
  "Real-time stream health monitoring",
  "Adaptive audio balancing",
  "Intelligent audio enhancement",
];

/* ============================================================================
 * HELPERS
 * ========================================================================== */

function getCategoryFromTemplate(
  templateCategory: string,
): string {
  const normalized = templateCategory
    .trim()
    .toLowerCase();

  const directCategory = categories.find(
    (category) =>
      category.toLowerCase() === normalized,
  );

  if (directCategory) {
    return directCategory;
  }

  if (
    normalized.includes("marketing") ||
    normalized.includes("social")
  ) {
    return "Creator Event";
  }

  if (normalized.includes("commerce")) {
    return "Product Launch";
  }

  if (normalized.includes("business")) {
    return "Conference";
  }

  if (normalized.includes("dashboard")) {
    return "Webinar";
  }

  return "Product Launch";
}

function createBroadcastId(): string {
  return `broadcast-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 8)}`;
}

function getStoredBroadcasts(): StoredBroadcast[] {
  try {
    const stored =
      window.localStorage.getItem(
        "pulseLiveBroadcasts",
      );

    if (!stored) {
      return [];
    }

    const parsed: unknown = JSON.parse(stored);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed as StoredBroadcast[];
  } catch {
    return [];
  }
}

function saveBroadcasts(
  broadcasts: StoredBroadcast[],
): void {
  window.localStorage.setItem(
    "pulseLiveBroadcasts",
    JSON.stringify(broadcasts),
  );
}

/* ============================================================================
 * PAGE
 * ========================================================================== */

export default function CreateBroadcast(): ReactElement {
  const navigate = useNavigate();
  const location = useLocation();

  const locationState =
    location.state as
      | CreateBroadcastLocationState
      | null;

  const marketplaceTemplate =
    locationState?.source === "marketplace"
      ? locationState.template
      : undefined;

  const [form, setForm] =
    useState<BroadcastForm>(() => {
      if (!marketplaceTemplate) {
        return initialForm;
      }

      return {
        ...initialForm,
        title: marketplaceTemplate.name,
        description:
          marketplaceTemplate.description,
        category: getCategoryFromTemplate(
          marketplaceTemplate.category,
        ),
      };
    });

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [isAiEnabled, setIsAiEnabled] =
    useState(true);

  const [showTemplateInfo, setShowTemplateInfo] =
    useState(Boolean(marketplaceTemplate));

  /* ==========================================================================
   * UPDATE FIELD
   * ======================================================================== */

  const updateField = <
    K extends keyof BroadcastForm,
  >(
    field: K,
    value: BroadcastForm[K],
  ): void => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  /* ==========================================================================
   * SUBMIT
   * ======================================================================== */

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ): void => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const title = form.title.trim();

    if (!title) {
      return;
    }

    setIsSubmitting(true);

    const hasSchedule = Boolean(
      form.scheduledDate &&
        form.scheduledTime,
    );

    const createdAt =
      new Date().toISOString();

    const newBroadcast: StoredBroadcast = {
      id: createBroadcastId(),

      title,

      description:
        form.description.trim(),

      platform:
        form.platform,

      category:
        form.category,

      visibility:
        form.visibility,

      scheduledDate:
        form.scheduledDate,

      scheduledTime:
        form.scheduledTime,

      aiEnabled:
        isAiEnabled,

      /*
       * IMPORTANT:
       * No schedule = immediately LIVE.
       * Schedule present = SCHEDULED.
       */
      status: hasSchedule
        ? "Scheduled"
        : "Live",

      isLive: !hasSchedule,

      startedAt: hasSchedule
        ? null
        : createdAt,

      createdAt,

      source:
        marketplaceTemplate
          ? "marketplace"
          : "manual",

      template:
        marketplaceTemplate
          ? {
              id: marketplaceTemplate.id,
              name: marketplaceTemplate.name,
              description:
                marketplaceTemplate.description,
              category:
                marketplaceTemplate.category,
              author:
                marketplaceTemplate.author,
              tags:
                marketplaceTemplate.tags,
              icon:
                marketplaceTemplate.icon,
            }
          : null,
    };

    try {
      const existingBroadcasts =
        getStoredBroadcasts();

      const updatedBroadcasts = [
        newBroadcast,
        ...existingBroadcasts,
      ];

      saveBroadcasts(
        updatedBroadcasts,
      );

      /*
       * Small delay gives the button a real
       * submitting state before navigation.
       */
      window.setTimeout(() => {
        setIsSubmitting(false);

        navigate("/broadcasts", {
          replace: true,
          state: {
            created: true,
            live: !hasSchedule,
            scheduled: hasSchedule,
            source:
              marketplaceTemplate
                ? "marketplace"
                : "create-broadcast",
            broadcast:
              newBroadcast,
          },
        });
      }, 350);
    } catch {
      setIsSubmitting(false);
    }
  };

  /* ==========================================================================
   * RESET
   * ======================================================================== */

  const handleReset = (): void => {
    if (marketplaceTemplate) {
      setForm({
        ...initialForm,

        title:
          marketplaceTemplate.name,

        description:
          marketplaceTemplate.description,

        category:
          getCategoryFromTemplate(
            marketplaceTemplate.category,
          ),
      });

      setIsAiEnabled(true);

      return;
    }

    setForm({
      ...initialForm,
    });

    setIsAiEnabled(true);
  };

  /* ==========================================================================
   * BACK
   * ======================================================================== */

  const handleBack = (): void => {
    if (marketplaceTemplate) {
      navigate("/marketplace");
      return;
    }

    navigate("/");
  };

  /* ==========================================================================
   * RENDER
   * ======================================================================== */

  return (
    <main className={styles.page}>

      {/* ======================================================================
       * BACK
       * ==================================================================== */}

      <button
        type="button"
        className={styles.backButton}
        onClick={handleBack}
      >
        <IconArrowLeft
          size={16}
          stroke={2}
        />

        {marketplaceTemplate
          ? "Back to Marketplace"
          : "Back to Dashboard"}
      </button>

      {/* ======================================================================
       * MARKETPLACE TEMPLATE BANNER
       * ==================================================================== */}

      {marketplaceTemplate &&
        showTemplateInfo && (
          <section
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              gap: "14px",
              marginTop: "18px",
              padding: "14px 16px",
              border:
                "1px solid rgba(99, 91, 255, 0.18)",
              borderRadius: "14px",
              background:
                "linear-gradient(135deg, rgba(99,91,255,0.08), rgba(124,92,255,0.035))",
              boxShadow:
                "0 8px 30px rgba(99,91,255,0.06)",
            }}
          >
            <div
              style={{
                display: "grid",
                width: "38px",
                height: "38px",
                flex: "0 0 38px",
                placeItems: "center",
                borderRadius: "11px",
                background:
                  "linear-gradient(135deg, #635bff, #8b5cf6)",
                color: "#ffffff",
                boxShadow:
                  "0 8px 20px rgba(99,91,255,0.22)",
              }}
            >
              <IconTemplate
                size={19}
                stroke={2}
              />
            </div>

            <div
              style={{
                minWidth: 0,
                flex: 1,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "7px",
                  marginBottom: "3px",
                  color: "#635bff",
                  fontSize: "10px",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                Template applied
              </div>

              <div
                style={{
                  color: "#0f172a",
                  fontSize: "14px",
                  fontWeight: 700,
                  lineHeight: 1.3,
                }}
              >
                {marketplaceTemplate.name}
              </div>

              <div
                style={{
                  marginTop: "2px",
                  color: "#64748b",
                  fontSize: "11px",
                  lineHeight: 1.4,
                }}
              >
                From the PulseLive AI
                Marketplace ·{" "}
                {marketplaceTemplate.category}
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setShowTemplateInfo(false)
              }
              aria-label="Dismiss template information"
              style={{
                display: "grid",
                width: "30px",
                height: "30px",
                flex: "0 0 30px",
                placeItems: "center",
                border:
                  "1px solid rgba(15,23,42,0.08)",
                borderRadius: "9px",
                background:
                  "rgba(255,255,255,0.72)",
                color: "#64748b",
                cursor: "pointer",
              }}
            >
              <IconX
                size={15}
                stroke={2}
              />
            </button>
          </section>
        )}

      {/* ======================================================================
       * HEADER
       * ==================================================================== */}

      <header className={styles.pageHeader}>
        <div className={styles.headerContent}>
          <span className={styles.eyebrow}>
            <IconBroadcast
              size={15}
            />

            Broadcast Studio
          </span>

          <h1 className={styles.title}>
            {marketplaceTemplate
              ? "Customize your template"
              : "Create a broadcast"}
          </h1>

          <p className={styles.subtitle}>
            {marketplaceTemplate
              ? "Your marketplace template has been loaded. Customize the configuration below before going live."
              : "Configure your broadcast, connect a streaming destination, and let PulseLive AI optimize the experience before you go live."}
          </p>
        </div>

        <div
          className={
            styles.systemStatus
          }
        >
          <span
            className={
              styles.systemStatusDot
            }
          />

          AI systems operational
        </div>
      </header>

      {/* ======================================================================
       * FORM
       * ==================================================================== */}

      <form
        className={styles.form}
        onSubmit={handleSubmit}
      >
        <div
          className={
            styles.contentGrid
          }
        >

          {/* ==================================================================
           * BROADCAST DETAILS
           * ================================================================== */}

          <section
            className={styles.card}
          >
            <div
              className={
                styles.cardHeader
              }
            >
              <h2
                className={
                  styles.cardTitle
                }
              >
                Broadcast details
              </h2>

              <p
                className={
                  styles.cardDescription
                }
              >
                {marketplaceTemplate
                  ? "The selected marketplace template has pre-filled your core broadcast information."
                  : "Define the core information for your live event."}
              </p>
            </div>

            <div
              className={
                styles.formFields
              }
            >

              {/* TITLE */}

              <label
                className={styles.field}
              >
                <span
                  className={
                    styles.fieldLabel
                  }
                >
                  Broadcast title
                </span>

                <input
                  className={
                    styles.input
                  }
                  value={form.title}
                  onChange={(event) =>
                    updateField(
                      "title",
                      event.target.value,
                    )
                  }
                  placeholder="e.g. Global Product Launch 2026"
                  required
                />
              </label>

              {/* DESCRIPTION */}

              <label
                className={styles.field}
              >
                <span
                  className={
                    styles.fieldLabel
                  }
                >
                  Description
                </span>

                <textarea
                  className={
                    styles.textarea
                  }
                  value={
                    form.description
                  }
                  onChange={(event) =>
                    updateField(
                      "description",
                      event.target.value,
                    )
                  }
                  placeholder="Tell your audience what this broadcast is about..."
                  rows={5}
                />
              </label>

              {/* PLATFORM + CATEGORY */}

              <div
                className={
                  styles.fieldGrid
                }
              >
                <label
                  className={
                    styles.field
                  }
                >
                  <span
                    className={
                      styles.fieldLabel
                    }
                  >
                    Platform
                  </span>

                  <div
                    className={
                      styles.selectWrapper
                    }
                  >
                    <select
                      className={
                        styles.select
                      }
                      value={
                        form.platform
                      }
                      onChange={(event) =>
                        updateField(
                          "platform",
                          event.target.value,
                        )
                      }
                    >
                      {platforms.map(
                        (platform) => (
                          <option
                            key={platform}
                            value={platform}
                          >
                            {platform}
                          </option>
                        ),
                      )}
                    </select>

                    <IconChevronDown
                      className={
                        styles.selectIcon
                      }
                      size={16}
                    />
                  </div>
                </label>

                <label
                  className={
                    styles.field
                  }
                >
                  <span
                    className={
                      styles.fieldLabel
                    }
                  >
                    Category
                  </span>

                  <div
                    className={
                      styles.selectWrapper
                    }
                  >
                    <select
                      className={
                        styles.select
                      }
                      value={
                        form.category
                      }
                      onChange={(event) =>
                        updateField(
                          "category",
                          event.target.value,
                        )
                      }
                    >
                      {categories.map(
                        (category) => (
                          <option
                            key={category}
                            value={category}
                          >
                            {category}
                          </option>
                        ),
                      )}
                    </select>

                    <IconChevronDown
                      className={
                        styles.selectIcon
                      }
                      size={16}
                    />
                  </div>
                </label>
              </div>

              {/* VISIBILITY */}

              <label
                className={styles.field}
              >
                <span
                  className={
                    styles.fieldLabel
                  }
                >
                  Visibility
                </span>

                <div
                  className={
                    styles.selectWrapper
                  }
                >
                  <select
                    className={
                      styles.select
                    }
                    value={
                      form.visibility
                    }
                    onChange={(event) =>
                      updateField(
                        "visibility",
                        event.target.value,
                      )
                    }
                  >
                    {visibilityOptions.map(
                      (visibility) => (
                        <option
                          key={visibility}
                          value={visibility}
                        >
                          {visibility}
                        </option>
                      ),
                    )}
                  </select>

                  <IconChevronDown
                    className={
                      styles.selectIcon
                    }
                    size={16}
                  />
                </div>
              </label>

              {/* TEMPLATE DETAILS */}

              {marketplaceTemplate && (
                <div
                  style={{
                    marginTop: "4px",
                    padding:
                      "13px 14px",
                    border:
                      "1px solid rgba(99,91,255,0.14)",
                    borderRadius: "12px",
                    background:
                      "rgba(99,91,255,0.035)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "7px",
                      marginBottom: "8px",
                      color: "#635bff",
                      fontSize: "11px",
                      fontWeight: 700,
                    }}
                  >
                    <IconTemplate
                      size={14}
                    />

                    Marketplace template
                  </div>

                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "6px",
                    }}
                  >
                    {marketplaceTemplate.tags.map(
                      (tag) => (
                        <span
                          key={tag}
                          style={{
                            display:
                              "inline-flex",
                            alignItems:
                              "center",
                            minHeight:
                              "24px",
                            padding:
                              "0 9px",
                            border:
                              "1px solid rgba(99,91,255,0.12)",
                            borderRadius:
                              "999px",
                            background:
                              "rgba(255,255,255,0.78)",
                            color:
                              "#475569",
                            fontSize:
                              "10px",
                            fontWeight:
                              600,
                          }}
                        >
                          {tag}
                        </span>
                      ),
                    )}
                  </div>

                  <p
                    style={{
                      margin:
                        "9px 0 0",
                      color:
                        "#64748b",
                      fontSize:
                        "11px",
                      lineHeight:
                        1.5,
                    }}
                  >
                    Created by{" "}
                    <strong
                      style={{
                        color:
                          "#334155",
                      }}
                    >
                      {
                        marketplaceTemplate.author
                      }
                    </strong>
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* ==================================================================
           * RIGHT SIDEBAR
           * ================================================================== */}

          <aside
            className={
              styles.sidebar
            }
          >

            {/* SCHEDULE */}

            <section
              className={
                styles.sidebarCard
              }
            >
              <div
                className={
                  styles.sidebarHeader
                }
              >
                <IconCalendarEvent
                  className={
                    styles.sidebarHeaderIcon
                  }
                  size={18}
                />

                <h2
                  className={
                    styles.sidebarTitle
                  }
                >
                  Schedule
                </h2>
              </div>

              <div
                className={
                  styles.scheduleFields
                }
              >
                <label
                  className={
                    styles.field
                  }
                >
                  <span
                    className={
                      styles.fieldLabel
                    }
                  >
                    Date
                  </span>

                  <div
                    className={
                      styles.dateInputWrapper
                    }
                  >
                    <input
                      className={`${styles.input} ${styles.dateInput}`}
                      type="date"
                      value={
                        form.scheduledDate
                      }
                      onChange={(event) =>
                        updateField(
                          "scheduledDate",
                          event.target.value,
                        )
                      }
                    />

                    <IconCalendarEvent
                      className={
                        styles.dateIcon
                      }
                      size={15}
                    />
                  </div>
                </label>

                <label
                  className={
                    styles.field
                  }
                >
                  <span
                    className={
                      styles.fieldLabel
                    }
                  >
                    Time
                  </span>

                  <div
                    className={
                      styles.dateInputWrapper
                    }
                  >
                    <input
                      className={`${styles.input} ${styles.dateInput}`}
                      type="time"
                      value={
                        form.scheduledTime
                      }
                      onChange={(event) =>
                        updateField(
                          "scheduledTime",
                          event.target.value,
                        )
                      }
                    />

                    <IconClock
                      className={
                        styles.dateIcon
                      }
                      size={15}
                    />
                  </div>
                </label>
              </div>
            </section>

            {/* AI OPTIMIZATION */}

            <section
              className={
                styles.aiCard
              }
            >
              <div
                className={
                  styles.aiHeader
                }
              >
                <div
                  className={
                    styles.aiHeading
                  }
                >
                  <div
                    className={
                      styles.aiIcon
                    }
                  >
                    <IconSparkles
                      size={17}
                    />
                  </div>

                  <div>
                    <h2
                      className={
                        styles.aiTitle
                      }
                    >
                      AI optimization
                    </h2>

                    <p
                      className={
                        styles.aiDescription
                      }
                    >
                      Let AI optimize
                      scenes, audio,
                      and broadcast
                      quality.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={
                    isAiEnabled
                  }
                  aria-label="Enable AI optimization"
                  className={`${styles.switch} ${
                    isAiEnabled
                      ? styles.switchEnabled
                      : ""
                  }`}
                  onClick={() =>
                    setIsAiEnabled(
                      (current) =>
                        !current,
                    )
                  }
                >
                  <span
                    className={
                      styles.switchThumb
                    }
                  />
                </button>
              </div>

              <div
                className={
                  styles.aiFeatures
                }
              >
                {aiFeatures.map(
                  (feature) => (
                    <div
                      className={
                        styles.aiFeature
                      }
                      key={feature}
                    >
                      <IconSparkles
                        size={12}
                      />

                      {feature}
                    </div>
                  ),
                )}
              </div>
            </section>

            {/* READY */}

            <section
              className={
                styles.readyCard
              }
            >
              <div
                className={
                  styles.readyHeader
                }
              >
                <IconVideo
                  className={
                    styles.readyIcon
                  }
                  size={17}
                />

                <span
                  className={
                    styles.readyLabel
                  }
                >
                  {form.scheduledDate &&
                  form.scheduledTime
                    ? "Ready to schedule"
                    : "Ready to go live"}
                </span>
              </div>

              <p
                className={
                  styles.readyDescription
                }
              >
                {form.scheduledDate &&
                form.scheduledTime
                  ? "Your broadcast will be scheduled for the selected date and time."
                  : "Your broadcast will be created as LIVE immediately."}
              </p>
            </section>
          </aside>
        </div>

        {/* ====================================================================
         * ACTIONS
         * ================================================================== */}

        <div
          className={
            styles.actions
          }
        >
          <button
            type="button"
            className={
              styles.secondaryButton
            }
            onClick={
              handleReset
            }
            disabled={
              isSubmitting
            }
          >
            Reset
          </button>

          <button
            type="submit"
            className={
              styles.primaryButton
            }
            disabled={
              isSubmitting ||
              !form.title.trim()
            }
          >
            <IconBroadcast
              size={16}
            />

            {isSubmitting
              ? "Creating..."
              : form.scheduledDate &&
                  form.scheduledTime
                ? marketplaceTemplate
                  ? "Schedule from Template"
                  : "Schedule Broadcast"
                : marketplaceTemplate
                  ? "Go Live from Template"
                  : "Go Live"}
          </button>
        </div>
      </form>
    </main>
  );
}