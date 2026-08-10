import {
  IconBroadcast,
  IconChevronRight,
  IconPlayerPause,
  IconPlayerPlay,
  IconUsers,
} from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";
import { useState, type ReactElement } from "react";

import styles from "./LiveBroadcasts.module.css";

type BroadcastStatus = "live" | "paused";

type Broadcast = {
  id: string;
  title: string;
  location: string;
  viewers: string;
  duration: string;
  status: BroadcastStatus;
  thumbnail: "launch" | "summit" | "creator";
};

const initialBroadcasts: Broadcast[] = [
  {
    id: "global-product-launch",
    title: "Global Product Launch",
    location: "Main Stage",
    viewers: "12.4K",
    duration: "01:42:18",
    status: "live",
    thumbnail: "launch",
  },
  {
    id: "ai-leadership-summit",
    title: "AI Leadership Summit",
    location: "Executive",
    viewers: "8.7K",
    duration: "00:58:42",
    status: "live",
    thumbnail: "summit",
  },
  {
    id: "creator-strategy-session",
    title: "Creator Strategy Session",
    location: "Studio B",
    viewers: "3.2K",
    duration: "00:31:09",
    status: "paused",
    thumbnail: "creator",
  },
];

export default function LiveBroadcasts(): ReactElement {
  const navigate = useNavigate();

  const [broadcasts, setBroadcasts] =
    useState<Broadcast[]>(initialBroadcasts);

  const liveCount = broadcasts.filter(
    (broadcast) => broadcast.status === "live",
  ).length;

  const handleOpenBroadcast = (broadcast: Broadcast) => {
    navigate("/broadcasts", {
      state: {
        selectedBroadcast: broadcast.id,
        source: "live-broadcasts",
      },
    });
  };

  const handleToggleStatus = (
    event: React.MouseEvent<HTMLButtonElement>,
    id: string,
  ) => {
    event.stopPropagation();

    setBroadcasts((current) =>
      current.map((broadcast) =>
        broadcast.id === id
          ? {
              ...broadcast,
              status:
                broadcast.status === "live"
                  ? "paused"
                  : "live",
            }
          : broadcast,
      ),
    );
  };

  return (
    <section
      className={styles.card}
      aria-labelledby="live-broadcasts-title"
    >
      <header className={styles.header}>
        <div className={styles.headerIdentity}>
          <div className={styles.headerIcon}>
            <IconBroadcast size={20} stroke={1.8} />
          </div>

          <div>
            <span className={styles.eyebrow}>
              Streaming
            </span>

            <h2
              id="live-broadcasts-title"
              className={styles.title}
            >
              Live broadcasts
            </h2>
          </div>
        </div>

        <div className={styles.liveCounter}>
          <span className={styles.liveDot} />
          {liveCount} live
        </div>
      </header>

      <div className={styles.broadcastList}>
        {broadcasts.map((broadcast) => (
          <article
            key={broadcast.id}
            className={styles.broadcast}
            role="button"
            tabIndex={0}
            onClick={() =>
              handleOpenBroadcast(broadcast)
            }
            onKeyDown={(event) => {
              if (
                event.key === "Enter" ||
                event.key === " "
              ) {
                event.preventDefault();
                handleOpenBroadcast(broadcast);
              }
            }}
            aria-label={`Open ${broadcast.title}`}
          >
            <div
              className={`${styles.thumbnail} ${styles[broadcast.thumbnail]}`}
            >
              <div className={styles.thumbnailGlow} />

              <div className={styles.thumbnailTop}>
                <span
                  className={
                    broadcast.status === "live"
                      ? styles.liveBadge
                      : styles.pausedBadge
                  }
                >
                  {broadcast.status === "live"
                    ? "LIVE"
                    : "PAUSED"}
                </span>
              </div>

              <div className={styles.thumbnailCenter}>
                <IconBroadcast
                  size={28}
                  stroke={1.5}
                />
              </div>

              <div className={styles.thumbnailLines}>
                <span />
                <span />
                <span />
              </div>
            </div>

            <div className={styles.broadcastInfo}>
              <div className={styles.broadcastMain}>
                <h3>{broadcast.title}</h3>

                <div className={styles.metadata}>
                  <span>{broadcast.location}</span>

                  <span className={styles.separator}>
                    •
                  </span>

                  <span className={styles.viewerMeta}>
                    <IconUsers
                      size={14}
                      stroke={1.8}
                    />
                    {broadcast.viewers}
                  </span>

                  <span className={styles.separator}>
                    •
                  </span>

                  <span>{broadcast.duration}</span>
                </div>
              </div>

              <button
                type="button"
                className={
                  broadcast.status === "live"
                    ? styles.statusLive
                    : styles.statusPaused
                }
                onClick={(event) =>
                  handleToggleStatus(
                    event,
                    broadcast.id,
                  )
                }
              >
                {broadcast.status === "live" ? (
                  <>
                    <IconPlayerPlay
                      size={13}
                      fill="currentColor"
                    />
                    Live
                  </>
                ) : (
                  <>
                    <IconPlayerPause size={13} />
                    Paused
                  </>
                )}
              </button>

              <IconChevronRight
                className={styles.rowArrow}
                size={18}
              />
            </div>
          </article>
        ))}
      </div>

      <button
        type="button"
        className={styles.controlButton}
        onClick={() =>
          navigate("/broadcasts", {
            state: {
              source: "live-broadcasts",
            },
          })
        }
      >
        <span>View broadcast control center</span>
        <IconChevronRight size={17} />
      </button>
    </section>
  );
}