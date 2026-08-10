import {
  IconBroadcast,
  IconCalendarEvent,
  IconClock,
  IconDots,
  IconEdit,
  IconEye,
  IconCopy,
  IconTrash,
  IconPlus,
  IconSearch,
  IconVideo,
} from "@tabler/icons-react";

import {
  useEffect,
  useMemo,
  useState,
  type ReactElement,
} from "react";

import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import styles from "./Broadcasts.module.css";

/* ============================================================================
 * TYPES
 * ========================================================================== */

type BroadcastStatus =
  | "Live"
  | "Scheduled"
  | "Draft"
  | "Paused"
  | "Completed";

type Broadcast = {
  id: string;
  title: string;
  platform: string;
  status: BroadcastStatus;
  viewers: string;
  date: string;
  time: string;
  description?: string;
  category?: string;
  visibility?: string;
  isLive?: boolean;
  startedAt?: string | null;
  createdAt?: string;
  source?: "marketplace" | "manual";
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
  template: unknown;
};

type PlatformFilter =
  | "All"
  | "YouTube Live"
  | "LinkedIn Live"
  | "Twitch"
  | "Custom RTMP";

type Tab =
  | "All"
  | "Live"
  | "Scheduled"
  | "Completed";

/* ============================================================================
 * DEMO DATA
 * ========================================================================== */

const demoBroadcasts: Broadcast[] = [
  {
    id: "demo-1",
    title: "Global Product Launch 2026",
    platform: "YouTube Live",
    status: "Live",
    viewers: "2.4K",
    date: "Today",
    time: "Live now",
    isLive: true,
  },
  {
    id: "demo-2",
    title: "AI Infrastructure Deep Dive",
    platform: "LinkedIn Live",
    status: "Scheduled",
    viewers: "—",
    date: "Aug 09, 2026",
    time: "10:30 AM",
  },
  {
    id: "demo-3",
    title: "Creator Economy Summit",
    platform: "Twitch",
    status: "Scheduled",
    viewers: "—",
    date: "Aug 10, 2026",
    time: "2:00 PM",
  },
  {
    id: "demo-4",
    title: "Weekly Product Update",
    platform: "YouTube Live",
    status: "Completed",
    viewers: "8.7K",
    date: "Aug 07, 2026",
    time: "4:00 PM",
  },
  {
    id: "demo-5",
    title: "Engineering Town Hall",
    platform: "Custom RTMP",
    status: "Completed",
    viewers: "1.9K",
    date: "Aug 06, 2026",
    time: "6:30 PM",
  },
];

const tabs: Tab[] = [
  "All",
  "Live",
  "Scheduled",
  "Completed",
];

const platformFilters: PlatformFilter[] = [
  "All",
  "YouTube Live",
  "LinkedIn Live",
  "Twitch",
  "Custom RTMP",
];

/* ============================================================================
 * LOCAL STORAGE
 * ========================================================================== */

function getStoredBroadcasts(): StoredBroadcast[] {
  try {
    const raw = window.localStorage.getItem(
      "pulseLiveBroadcasts",
    );

    if (!raw) {
      return [];
    }

    const parsed: unknown = JSON.parse(raw);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed as StoredBroadcast[];
  } catch {
    return [];
  }
}

/* ============================================================================
 * DATE HELPERS
 * ========================================================================== */

function formatDate(
  scheduledDate: string,
): string {
  if (!scheduledDate) {
    return "Today";
  }

  const date = new Date(
    `${scheduledDate}T00:00:00`,
  );

  if (Number.isNaN(date.getTime())) {
    return scheduledDate;
  }

  return date.toLocaleDateString(
    "en-US",
    {
      month: "short",
      day: "2-digit",
      year: "numeric",
    },
  );
}

function formatTime(
  scheduledTime: string,
): string {
  if (!scheduledTime) {
    return "Live now";
  }

  const [hours, minutes] =
    scheduledTime.split(":");

  const hour = Number(hours);

  if (
    Number.isNaN(hour) ||
    !minutes
  ) {
    return scheduledTime;
  }

  const date = new Date();

  date.setHours(
    hour,
    Number(minutes),
    0,
    0,
  );

  return date.toLocaleTimeString(
    "en-US",
    {
      hour: "numeric",
      minute: "2-digit",
    },
  );
}

/* ============================================================================
 * CONVERTER
 * ========================================================================== */
function getDeletedBroadcastIds(): string[] {
  try {
    const raw = window.localStorage.getItem(
      "pulseLiveDeletedBroadcasts",
    );

    if (!raw) {
      return [];
    }

    const parsed: unknown = JSON.parse(raw);

    return Array.isArray(parsed)
      ? parsed.filter(
          (value): value is string =>
            typeof value === "string",
        )
      : [];
  } catch {
    return [];
  }
}

function markBroadcastDeleted(
  broadcastId: string,
): void {
  const ids = getDeletedBroadcastIds();

  if (!ids.includes(broadcastId)) {
    window.localStorage.setItem(
      "pulseLiveDeletedBroadcasts",
      JSON.stringify([
        ...ids,
        broadcastId,
      ]),
    );
  }
}



function convertStoredBroadcast(
  broadcast: StoredBroadcast,
): Broadcast {
  const isLive =
    broadcast.status === "Live" ||
    broadcast.isLive === true;

  return {
    id: broadcast.id,

    title:
      broadcast.title ||

      "Untitled Broadcast",

    platform:
      broadcast.platform ||

      "Custom RTMP",

    status:
      broadcast.status,

    viewers:
      isLive
        ? "Live"
        : "—",

    date:
      isLive
        ? "Today"
        : formatDate(
            broadcast.scheduledDate,
          ),

    time:
      isLive
        ? "Live now"
        : formatTime(
            broadcast.scheduledTime,
          ),

    description:
      broadcast.description,

    category:
      broadcast.category,

    visibility:
      broadcast.visibility,

    isLive,

    startedAt:
      broadcast.startedAt,

    createdAt:
      broadcast.createdAt,

    source:
      broadcast.source,
  };
}

/* ============================================================================
 * PAGE
 * ========================================================================== */

export default function Broadcasts(): ReactElement {
  const navigate = useNavigate();

  const location = useLocation();

  const [activeTab, setActiveTab] =
    useState<Tab>("All");

  const [search, setSearch] =
    useState("");

  const [
    platformFilter,
    setPlatformFilter,
  ] =
    useState<PlatformFilter>("All");

  const [openMenuId, setOpenMenuId] =
    useState<string | null>(null);

  const [menuPosition, setMenuPosition] =
    useState<{
      top: number;
      left: number;
    } | null>(null);

  const [selectedBroadcast, setSelectedBroadcast] =
    useState<Broadcast | null>(null);

  /*
   * Read localStorage on every render.
   *
   * This is intentional for this frontend-only
   * submission build so the broadcast created
   * from Create Broadcast appears immediately
   * after navigation.
   */
  const storedBroadcasts =
    useMemo(() => {
      return getStoredBroadcasts()
        .map(convertStoredBroadcast);
    }, [
      location.key,
    ]);

  const allBroadcasts =
    useMemo(() => {
      const storedIds =
        new Set(
          storedBroadcasts.map(
            (broadcast) =>
              broadcast.id,
          ),
        );

      const deletedIds = new Set(
        getDeletedBroadcastIds(),
      );

      return [
        ...storedBroadcasts,

        ...demoBroadcasts.filter(
          (broadcast) =>
            !storedIds.has(broadcast.id) &&
            !deletedIds.has(broadcast.id),
        ),
      ];
    }, [storedBroadcasts]);

  /* ==========================================================================
   * FILTER
   * ======================================================================== */

  const filteredBroadcasts =
    useMemo(() => {
      const normalizedSearch =
        search
          .trim()
          .toLowerCase();

      return allBroadcasts.filter(
        (broadcast) => {
          const matchesTab =
            activeTab === "All" ||
            broadcast.status ===
              activeTab;

          const matchesPlatform =
            platformFilter ===
              "All" ||
            broadcast.platform ===
              platformFilter;

          const matchesSearch =
            normalizedSearch.length ===
              0 ||
            broadcast.title
              .toLowerCase()
              .includes(
                normalizedSearch,
              ) ||
            broadcast.platform
              .toLowerCase()
              .includes(
                normalizedSearch,
              );

          return (
            matchesTab &&
            matchesPlatform &&
            matchesSearch
          );
        },
      );
    }, [
      activeTab,
      allBroadcasts,
      platformFilter,
      search,
    ]);

  /* ==========================================================================
   * SUMMARY
   * ======================================================================== */

  const liveCount =
    allBroadcasts.filter(
      (broadcast) =>
        broadcast.status === "Live",
    ).length;

  const scheduledCount =
    allBroadcasts.filter(
      (broadcast) =>
        broadcast.status ===
        "Scheduled",
    ).length;

  const completedCount =
    allBroadcasts.filter(
      (broadcast) =>
        broadcast.status ===
        "Completed",
    ).length;

  /* ==========================================================================
   * RENDER
   * ======================================================================== */

  /* ==========================================================================
   * BROADCAST ACTIONS
   * ========================================================================== */

  useEffect(() => {
    if (!openMenuId) {
      return;
    }

    const closeMenu = () => {
      setOpenMenuId(null);
      setMenuPosition(null);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    document.addEventListener(
      "mousedown",
      closeMenu,
    );
    document.addEventListener(
      "touchstart",
      closeMenu,
    );
    window.addEventListener(
      "scroll",
      closeMenu,
      true,
    );
    document.addEventListener(
      "keydown",
      handleKeyDown,
    );

    const timer = window.setTimeout(
      closeMenu,
      5000,
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        closeMenu,
      );
      document.removeEventListener(
        "touchstart",
        closeMenu,
      );
      window.removeEventListener(
        "scroll",
        closeMenu,
        true,
      );
      document.removeEventListener(
        "keydown",
        handleKeyDown,
      );
      window.clearTimeout(timer);
    };
  }, [openMenuId]);

  const handleToggleMenu = (
    broadcastId: string,
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    event.stopPropagation();

    if (openMenuId === broadcastId) {
      setOpenMenuId(null);
      setMenuPosition(null);
      return;
    }

    const rect =
      event.currentTarget.getBoundingClientRect();

    const menuWidth = 190;
    const menuHeight = 224;
    const gap = 8;

    const preferredTop =
      rect.bottom + gap;

    const top =
      preferredTop + menuHeight >
      window.innerHeight
        ? Math.max(
            8,
            rect.top - menuHeight - gap,
          )
        : preferredTop;

    const left = Math.min(
      Math.max(
        8,
        rect.right - menuWidth,
      ),
      window.innerWidth -
        menuWidth -
        8,
    );

    setMenuPosition({
      top,
      left,
    });

    setOpenMenuId(broadcastId);
  };

  const handleViewBroadcast = (
    broadcast: Broadcast,
  ) => {
    setOpenMenuId(null);
    setMenuPosition(null);
    setSelectedBroadcast(broadcast);
  };

  const handleEditBroadcast = (
    broadcast: Broadcast,
  ) => {
    setOpenMenuId(null);
    setMenuPosition(null);
    navigate("/broadcasts/create", {
      state: {
        action: "edit",
        broadcastId: broadcast.id,
        broadcast,
      },
    });
  };

  const handleDuplicateBroadcast = (
    broadcast: Broadcast,
  ) => {
    const stored =
      getStoredBroadcasts();

    const duplicate: StoredBroadcast = {
      id: `broadcast-${Date.now()}`,
      title: `${broadcast.title} Copy`,
      description:
        broadcast.description ?? "",
      platform: broadcast.platform,
      category:
        broadcast.category ?? "",
      visibility:
        broadcast.visibility ?? "Public",
      scheduledDate: "",
      scheduledTime: "",
      aiEnabled: true,
      status: "Draft",
      isLive: false,
      startedAt: null,
      createdAt:
        new Date().toISOString(),
      source: "manual",
      template: null,
    };

    window.localStorage.setItem(
      "pulseLiveBroadcasts",
      JSON.stringify([
        duplicate,
        ...stored,
      ]),
    );

    setOpenMenuId(null);
    setMenuPosition(null);
    navigate("/broadcasts", {
      replace: true,
      state: {
        refreshAt: Date.now(),
      },
    });
  };

  const handleDeleteBroadcast = (
    broadcast: Broadcast,
  ) => {
    const confirmed =
      window.confirm(
        `Delete "${broadcast.title}"? This action cannot be undone.`,
      );

    if (!confirmed) {
      setOpenMenuId(null);
      return;
    }

    const stored =
      getStoredBroadcasts();

    window.localStorage.setItem(
      "pulseLiveBroadcasts",
      JSON.stringify(
        stored.filter(
          (item) =>
            item.id !== broadcast.id,
        ),
      ),
    );

    markBroadcastDeleted(
      broadcast.id,
    );

    setOpenMenuId(null);
    setSelectedBroadcast(null);

    navigate("/broadcasts", {
      replace: true,
      state: {
        refreshAt: Date.now(),
      },
    });
  };

  const handleCloseDetails = () => {
    setSelectedBroadcast(null);
  };

  return (
    <main className={styles.page}>

      {/* ======================================================================
       * HEADER
       * ==================================================================== */}

      <header className={styles.header}>
        <div
          className={
            styles.headerContent
          }
        >
          <span
            className={
              styles.eyebrow
            }
          >
            Broadcast operations
          </span>

          <h1
            className={
              styles.title
            }
          >
            Broadcasts
          </h1>

          <p
            className={
              styles.subtitle
            }
          >
            Manage live streams,
            scheduled events, and
            completed broadcasts from
            one workspace.
          </p>
        </div>

        <button
          type="button"
          className={
            styles.createButton
          }
          onClick={() =>
            navigate(
              "/broadcasts/create",
            )
          }
        >
          <IconPlus
            size={17}
            stroke={2}
            aria-hidden="true"
          />

          <span>
            Create Broadcast
          </span>
        </button>
      </header>

      {/* ======================================================================
       * FILTER TOOLBAR
       * ==================================================================== */}

      <section
        className={
          styles.toolbar
        }
        aria-label="Broadcast filters"
      >
        <div
          className={styles.tabs}
          role="tablist"
          aria-label="Broadcast status"
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={
                activeTab === tab
              }
              className={`${
                styles.tab
              } ${
                activeTab === tab
                  ? styles.activeTab
                  : ""
              }`}
              onClick={() =>
                setActiveTab(tab)
              }
            >
              {tab}

              {tab !== "All" && (
                <span
                  style={{
                    marginLeft:
                      "6px",
                    opacity: 0.65,
                    fontSize:
                      "10px",
                  }}
                >
                  {
                    allBroadcasts.filter(
                      (
                        broadcast,
                      ) =>
                        broadcast.status ===
                        tab,
                    ).length
                  }
                </span>
              )}
            </button>
          ))}
        </div>

        <div
          className={
            styles.toolbarActions
          }
        >
          <label
            className={
              styles.search
            }
          >
            <IconSearch
              size={16}
              stroke={1.9}
              aria-hidden="true"
            />

            <input
              type="search"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value,
                )
              }
              placeholder="Search broadcasts..."
              aria-label="Search broadcasts"
            />
          </label>

          <select
            className={
              styles.filterButton
            }
            value={
              platformFilter
            }
            onChange={(event) =>
              setPlatformFilter(
                event.target
                  .value as PlatformFilter,
              )
            }
            aria-label="Filter broadcasts by platform"
          >
            {platformFilters.map(
              (platform) => (
                <option
                  key={platform}
                  value={platform}
                >
                  {platform ===
                  "All"
                    ? "All platforms"
                    : platform}
                </option>
              ),
            )}
          </select>
        </div>
      </section>

      {/* ======================================================================
       * SUMMARY
       * ==================================================================== */}

      <section
        className={
          styles.summaryGrid
        }
        aria-label="Broadcast summary"
      >
        <div
          className={
            styles.summaryCard
          }
        >
          <span
            className={
              styles.summaryLabel
            }
          >
            Live now
          </span>

          <strong
            className={
              styles.summaryValue
            }
          >
            {liveCount}
          </strong>

          <span
            className={
              styles.summaryMeta
            }
          >
            Active streams
          </span>
        </div>

        <div
          className={
            styles.summaryCard
          }
        >
          <span
            className={
              styles.summaryLabel
            }
          >
            Scheduled
          </span>

          <strong
            className={
              styles.summaryValue
            }
          >
            {scheduledCount}
          </strong>

          <span
            className={
              styles.summaryMeta
            }
          >
            Upcoming broadcasts
          </span>
        </div>

        <div
          className={
            styles.summaryCard
          }
        >
          <span
            className={
              styles.summaryLabel
            }
          >
            Completed
          </span>

          <strong
            className={
              styles.summaryValue
            }
          >
            {completedCount}
          </strong>

          <span
            className={
              styles.summaryMeta
            }
          >
            Available broadcasts
          </span>
        </div>
      </section>

      {/* ======================================================================
       * LIST
       * ==================================================================== */}

      <section
        className={
          styles.listCard
        }
      >
        <div
          className={
            styles.listHeader
          }
        >
          <div>
            <h2
              className={
                styles.listTitle
              }
            >
              Broadcast activity
            </h2>

            <p
              className={
                styles.listDescription
              }
            >
              Recent and upcoming
              broadcast operations.
            </p>
          </div>

          <button
            type="button"
            className={
              styles.viewButton
            }
            onClick={() =>
              navigate(
                "/calendar",
              )
            }
            aria-label="View broadcast calendar"
          >
            <span>
              View calendar
            </span>

            <IconCalendarEvent
              size={15}
              stroke={1.9}
              aria-hidden="true"
            />
          </button>
        </div>

        <div
          className={
            styles.broadcastList
          }
        >
          {filteredBroadcasts.length >
          0 ? (
            filteredBroadcasts.map(
              (broadcast) => (
                <article
                  className={
                    styles.broadcastRow
                  }
                  key={broadcast.id}
                >
                  {/* ==========================================================
                   * ICON
                   * ======================================================== */}

                  <div
                    className={
                      styles.broadcastIcon
                    }
                    aria-hidden="true"
                  >
                    {broadcast.status ===
                    "Live" ? (
                      <IconBroadcast
                        size={18}
                        stroke={1.9}
                      />
                    ) : (
                      <IconVideo
                        size={18}
                        stroke={1.9}
                      />
                    )}
                  </div>

                  {/* ==========================================================
                   * INFO
                   * ======================================================== */}

                  <div
                    className={
                      styles.broadcastInfo
                    }
                  >
                    <h3
                      className={
                        styles.broadcastTitle
                      }
                    >
                      {
                        broadcast.title
                      }
                    </h3>

                    <div
                      className={
                        styles.broadcastMeta
                      }
                    >
                      <span>
                        {
                          broadcast.platform
                        }
                      </span>

                      <span
                        className={
                          styles.metaDivider
                        }
                        aria-hidden="true"
                      >
                        •
                      </span>

                      <span>
                        {broadcast.status ===
                        "Live"
                          ? "Live stream"
                          : broadcast.viewers ===
                              "—"
                            ? "Upcoming"
                            : `${broadcast.viewers} viewers`}
                      </span>
                    </div>
                  </div>

                  {/* ==========================================================
                   * STATUS
                   * ======================================================== */}

                  <span
                    className={`${
                      styles.statusBadge
                    } ${
                      styles[
                        broadcast.status.toLowerCase()
                      ]
                    }`}
                  >
                    <span
                      className={
                        styles.statusDot
                      }
                      aria-hidden="true"
                    />

                    {
                      broadcast.status
                    }
                  </span>

                  {/* ==========================================================
                   * DATE
                   * ======================================================== */}

                  <div
                    className={
                      styles.date
                    }
                  >
                    <span>
                      {
                        broadcast.date
                      }
                    </span>

                    <span>
                      <IconClock
                        size={13}
                        stroke={1.9}
                        aria-hidden="true"
                      />

                      {
                        broadcast.time
                      }
                    </span>
                  </div>

                  {/* ==========================================================
                   * ACTION
                   * ======================================================== */}

                  <div
                    style={{
                      position: "relative",
                      flex: "0 0 auto",
                    }}
                    onMouseDown={(event) =>
                      event.stopPropagation()
                    }
                    onTouchStart={(event) =>
                      event.stopPropagation()
                    }
                  >
                    <button
                      type="button"
                      className={styles.moreButton}
                      aria-label={`More options for ${broadcast.title}`}
                      aria-expanded={
                        openMenuId === broadcast.id
                      }
                      aria-haspopup="menu"
                      onClick={(event) =>
                        handleToggleMenu(
                          broadcast.id,
                          event,
                        )
                      }
                    >
                      <IconDots
                        size={18}
                        stroke={1.9}
                        aria-hidden="true"
                      />
                    </button>


                  </div>
                </article>
              ),
            )
          ) : (
            <div
              className={
                styles.emptyState
              }
            >
              <div
                className={
                  styles.emptyIcon
                }
                aria-hidden="true"
              >
                <IconBroadcast
                  size={20}
                  stroke={1.9}
                />
              </div>

              <h3>
                No broadcasts found
              </h3>

              <p>
                Try changing your
                search, status, or
                platform filter.
              </p>

              <button
                type="button"
                className={
                  styles.createButton
                }
                onClick={() =>
                  navigate(
                    "/broadcasts/create",
                  )
                }
              >
                <IconPlus
                  size={16}
                />

                Create Broadcast
              </button>
            </div>
          )}
        </div>
      </section>
      {openMenuId &&
        menuPosition && (
          <div
            role="menu"
            aria-label="Broadcast actions"
            onMouseDown={(event) =>
              event.stopPropagation()
            }
            onTouchStart={(event) =>
              event.stopPropagation()
            }
            style={{
              position: "fixed",
              top: menuPosition.top,
              left: menuPosition.left,
              zIndex: 9999,
              width: 190,
              padding: 6,
              border:
                "1px solid #e3e7ef",
              borderRadius: 12,
              background: "#ffffff",
              boxShadow:
                "0 18px 50px rgba(17,24,39,.18)",
            }}
          >
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                const item =
                  allBroadcasts.find(
                    (value) =>
                      value.id === openMenuId,
                  );
                if (item) {
                  handleViewBroadcast(item);
                }
              }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                width: "100%",
                padding: "10px 10px",
                border: 0,
                borderRadius: 8,
                background: "transparent",
                color: "#17213a",
                fontFamily: "inherit",
                fontSize: 12,
                fontWeight: 600,
                textAlign: "left",
                cursor: "pointer",
              }}
            >
              <IconEye size={16} stroke={1.8} />
              <span>View broadcast</span>
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                const item =
                  allBroadcasts.find(
                    (value) =>
                      value.id === openMenuId,
                  );
                if (item) {
                  handleEditBroadcast(item);
                }
              }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                width: "100%",
                padding: "10px 10px",
                border: 0,
                borderRadius: 8,
                background: "transparent",
                color: "#17213a",
                fontFamily: "inherit",
                fontSize: 12,
                fontWeight: 600,
                textAlign: "left",
                cursor: "pointer",
              }}
            >
              <IconEdit size={16} stroke={1.8} />
              <span>Edit broadcast</span>
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                const item =
                  allBroadcasts.find(
                    (value) =>
                      value.id === openMenuId,
                  );
                if (item) {
                  handleDuplicateBroadcast(item);
                }
              }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                width: "100%",
                padding: "10px 10px",
                border: 0,
                borderRadius: 8,
                background: "transparent",
                color: "#17213a",
                fontFamily: "inherit",
                fontSize: 12,
                fontWeight: 600,
                textAlign: "left",
                cursor: "pointer",
              }}
            >
              <IconCopy size={16} stroke={1.8} />
              <span>Duplicate</span>
            </button>

            <div
              aria-hidden="true"
              style={{
                height: 1,
                margin: "5px 4px",
                background: "#edf0f5",
              }}
            />

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                const item =
                  allBroadcasts.find(
                    (value) =>
                      value.id === openMenuId,
                  );
                if (item) {
                  handleDeleteBroadcast(item);
                }
              }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                width: "100%",
                padding: "10px 10px",
                border: 0,
                borderRadius: 8,
                background: "transparent",
                color: "#d34d5b",
                fontFamily: "inherit",
                fontSize: 12,
                fontWeight: 600,
                textAlign: "left",
                cursor: "pointer",
              }}
            >
              <IconTrash size={16} stroke={1.8} />
              <span>Delete broadcast</span>
            </button>
          </div>
        )}

      {selectedBroadcast && (
        <div
          role="presentation"
          onMouseDown={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              handleCloseDetails();
            }
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 200,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 24,
            background:
              "rgba(9, 14, 29, 0.42)",
            backdropFilter:
              "blur(6px)",
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="broadcast-details-title"
            style={{
              width: "min(560px, 100%)",
              border:
                "1px solid #e2e7f0",
              borderRadius: 18,
              background: "#fff",
              boxShadow:
                "0 24px 80px rgba(17,24,39,.24)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: "20px 22px",
                borderBottom:
                  "1px solid #edf0f5",
                display: "flex",
                justifyContent:
                  "space-between",
                gap: 20,
              }}
            >
              <div>
                <span
                  style={{
                    display: "block",
                    marginBottom: 6,
                    color: "#6758ff",
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing:
                      ".12em",
                    textTransform:
                      "uppercase",
                  }}
                >
                  Broadcast details
                </span>
                <h2
                  id="broadcast-details-title"
                  style={{
                    margin: 0,
                    color: "#17213a",
                    fontSize: 20,
                  }}
                >
                  {selectedBroadcast.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={
                  handleCloseDetails
                }
                aria-label="Close"
                style={{
                  width: 34,
                  height: 34,
                  border:
                    "1px solid #e2e7f0",
                  borderRadius: 9,
                  background: "#fff",
                  cursor: "pointer",
                  fontSize: 20,
                }}
              >
                ×
              </button>
            </div>

            <div
              style={{
                padding: 22,
                display: "grid",
                gap: 12,
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(2,minmax(0,1fr))",
                  gap: 12,
                }}
              >
                {[
                  ["Platform", selectedBroadcast.platform],
                  ["Status", selectedBroadcast.status],
                  ["Date", selectedBroadcast.date],
                  ["Time", selectedBroadcast.time],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    style={{
                      padding: 14,
                      border:
                        "1px solid #edf0f5",
                      borderRadius: 12,
                    }}
                  >
                    <small
                      style={{
                        display: "block",
                        marginBottom: 5,
                        color: "#8b97ad",
                      }}
                    >
                      {label}
                    </small>
                    <strong>
                      {value}
                    </strong>
                  </div>
                ))}
              </div>

              {selectedBroadcast.description && (
                <div
                  style={{
                    padding: 14,
                    border:
                      "1px solid #edf0f5",
                    borderRadius: 12,
                  }}
                >
                  <small
                    style={{
                      display: "block",
                      marginBottom: 6,
                      color: "#8b97ad",
                    }}
                  >
                    Description
                  </small>
                  <p
                    style={{
                      margin: 0,
                      color: "#526078",
                      lineHeight: 1.6,
                    }}
                  >
                    {selectedBroadcast.description}
                  </p>
                </div>
              )}
            </div>

            <div
              style={{
                padding:
                  "0 22px 22px",
                display: "flex",
                justifyContent:
                  "flex-end",
                gap: 10,
              }}
            >
              <button
                type="button"
                onClick={
                  handleCloseDetails
                }
                style={{
                  padding:
                    "10px 16px",
                  border:
                    "1px solid #dce2ed",
                  borderRadius: 10,
                  background: "#fff",
                  color: "#526078",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Close
              </button>

              <button
                type="button"
                onClick={() =>
                  handleEditBroadcast(
                    selectedBroadcast,
                  )
                }
                style={{
                  padding:
                    "10px 16px",
                  border: 0,
                  borderRadius: 10,
                  background: "#6758ff",
                  color: "#fff",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Edit broadcast
              </button>
            </div>
          </section>
        </div>
      )}

    </main>
  );
}