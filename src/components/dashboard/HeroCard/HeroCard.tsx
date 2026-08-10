import {
  lazy,
  Suspense,
  useEffect,
  useState,
  type ReactElement,
} from "react";
import {
  IconArrowUpRight,
  IconBroadcast,
  IconSparkles,
  IconWand,
} from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";

import styles from "./HeroCard.module.css";

/* ========================================================================= */
/* THREE.JS / 3D SCENE LAZY LOADER                                          */
/* ========================================================================= */

/*
 * Important performance behavior:
 *
 * 1. HeroCard itself renders immediately.
 * 2. Three.js is NOT requested during the first render.
 * 3. Browser gets a chance to paint the dashboard first.
 * 4. After the browser becomes idle, the 3D scene is enabled.
 * 5. Only then is Hero3DScene / Three.js requested.
 *
 * This keeps the heavy ~877 KB Three.js vendor chunk out of the
 * initial critical rendering path.
 */

const Hero3DScene = lazy(
  () => import("./Hero3DScene"),
);

/* ========================================================================= */
/* TYPES                                                                     */
/* ========================================================================= */

type IdleWindow = Window & {
  requestIdleCallback?: (
    callback: () => void,
    options?: {
      timeout?: number;
    },
  ) => number;

  cancelIdleCallback?: (
    handle: number,
  ) => void;
};

/* ========================================================================= */
/* HERO CARD                                                                 */
/* ========================================================================= */

export default function HeroCard(): ReactElement {
  const navigate = useNavigate();

  /*
   * Three.js remains disabled during the initial render.
   *
   * This is intentionally false.
   */
  const [shouldLoad3D, setShouldLoad3D] =
    useState(false);

  /* ----------------------------------------------------------------------- */
  /* IDLE-TIME 3D LOADING                                                    */
  /* ----------------------------------------------------------------------- */

  useEffect(() => {
    let cancelled = false;

    const load3DScene = () => {
      if (cancelled) {
        return;
      }

      setShouldLoad3D(true);
    };

    const browserWindow =
      window as IdleWindow;

    /*
     * Prefer requestIdleCallback when available.
     *
     * timeout guarantees that the 3D scene will not remain deferred
     * indefinitely on a continuously busy browser.
     */
    if (
      typeof browserWindow.requestIdleCallback ===
      "function"
    ) {
      const idleHandle =
        browserWindow.requestIdleCallback(
          load3DScene,
          {
            timeout: 1500,
          },
        );

      return () => {
        cancelled = true;

        if (
          typeof browserWindow.cancelIdleCallback ===
          "function"
        ) {
          browserWindow.cancelIdleCallback(
            idleHandle,
          );
        }
      };
    }

    /*
     * Safari / older-browser fallback.
     *
     * Give the initial dashboard render a chance to complete before
     * enabling the heavy WebGL scene.
     */
    const timeoutHandle =
      window.setTimeout(
        load3DScene,
        300,
      );

    return () => {
      cancelled = true;
      window.clearTimeout(
        timeoutHandle,
      );
    };
  }, []);

  /* ----------------------------------------------------------------------- */
  /* NAVIGATION                                                               */
  /* ----------------------------------------------------------------------- */

  const handleCreateBroadcast =
    () => {
      navigate(
        "/broadcasts/create",
      );
    };

  const handleOpenAIStudio =
    () => {
      navigate(
        "/ai-studio",
      );
    };

  /* ----------------------------------------------------------------------- */
  /* RENDER                                                                   */
  /* ----------------------------------------------------------------------- */

  return (
    <>
      <style>
        {`
          [data-pulse-hero-content] {
            position: absolute !important;
            left: clamp(28px, 3.6vw, 56px) !important;
            right: auto !important;
            top: 50% !important;
            bottom: auto !important;
            transform: translateY(-50%) !important;
            width: min(39%, 470px) !important;
            max-width: 470px !important;
            min-width: 0 !important;
            margin: 0 !important;
            padding: 0 !important;
            text-align: left !important;
            z-index: 20 !important;
          }

          [data-pulse-hero-title] {
            width: 100% !important;
            max-width: 470px !important;
            margin: 0 !important;
            padding: 0 !important;
            text-align: left !important;

            font-size: clamp(
              31px,
              3.1vw,
              46px
            ) !important;

            line-height: 0.96 !important;
            letter-spacing: -0.06em !important;
            font-weight: 800 !important;
          }

          [data-pulse-description] {
            width: min(100%, 450px) !important;
            margin: 17px 0 22px !important;
            padding: 0 !important;

            font-size: clamp(
              12px,
              0.9vw,
              14px
            ) !important;

            line-height: 1.48 !important;
            text-align: left !important;
          }

          [data-pulse-live-card] {
            position: absolute !important;

            top: clamp(
              12px,
              2.1vh,
              22px
            ) !important;

            right: clamp(
              12px,
              2vw,
              28px
            ) !important;

            left: auto !important;
            bottom: auto !important;

            width: clamp(
              245px,
              21vw,
              315px
            ) !important;

            height: 92px !important;
            min-height: 92px !important;
            max-height: 92px !important;

            padding: 10px 14px 8px !important;

            margin: 0 !important;
            transform: none !important;

            z-index: 50 !important;
            box-sizing: border-box !important;

            border-radius: 20px !important;
            overflow: hidden !important;

            display: flex !important;
            flex-direction: column !important;
            align-items: stretch !important;
          }

          [data-pulse-live-card] .metricHeader {
            margin: 0 !important;
            flex: 0 0 auto !important;
            min-width: 0 !important;
          }

          [data-pulse-live-card] .metricValue {
            font-size: 32px !important;
            line-height: 0.9 !important;
            margin: 4px 0 0 !important;
            flex: 0 0 auto !important;
          }

          [data-pulse-live-card] .metricDescription {
            font-size: 7px !important;
            line-height: 1 !important;
            margin-top: 2px !important;
            white-space: nowrap !important;
            overflow: hidden !important;
            text-overflow: ellipsis !important;
            flex: 0 0 auto !important;
          }

          [data-pulse-live-card] .activity {
            width: 100% !important;
            height: 15px !important;
            margin-top: 5px !important;
            gap: 3px !important;
            overflow: hidden !important;
            align-items: flex-end !important;
            flex: 1 1 auto !important;
            min-height: 0 !important;
          }

          [data-pulse-live-card] .activityBar {
            flex: 1 1 auto !important;
            min-width: 3px !important;
          }

          @media (max-width: 1100px) {
            [data-pulse-hero-content] {
              width: 40% !important;
            }

            [data-pulse-live-card] {
              width: 260px !important;
            }
          }

          @media (max-width: 800px) {
            [data-pulse-hero-content] {
              width: 43% !important;
              left: 22px !important;
            }

            [data-pulse-live-card] {
              width: 235px !important;
              height: 84px !important;
              min-height: 84px !important;
              max-height: 84px !important;
            }

            [data-pulse-live-card] .metricValue {
              font-size: 31px !important;
            }
          }

          @media (max-width: 640px) {
            [data-pulse-hero-content] {
              width: 48% !important;
              left: 18px !important;
            }

            [data-pulse-live-card] {
              width: 205px !important;
              right: 10px !important;
            }

            [data-pulse-hero-title] {
              font-size: 28px !important;
            }
          }
        `}
      </style>

      <section
        className={styles.hero}
        aria-labelledby="hero-title"
        style={{
          position: "relative",
          overflow: "hidden",
          isolation: "isolate",
          minHeight: "420px",

          /*
           * Opaque base behind the WebGL scene.
           *
           * This also prevents a flash of the page background while
           * the deferred Three.js scene is loading.
           */
          background: "#01030a",
        }}
      >
        {/* =============================================================== */}
        {/* DEFERRED THREE.JS SCENE                                          */}
        {/* =============================================================== */}

        {shouldLoad3D && (
          <Suspense fallback={null}>
            <Hero3DScene />
          </Suspense>
        )}

        {/* =============================================================== */}
        {/* HERO ATMOSPHERIC GLOW                                            */}
        {/* =============================================================== */}

        <div
          className={styles.glow}
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 1,
            pointerEvents: "none",
            background:
              "radial-gradient(circle at 76% 48%, rgba(104,76,255,0.10), transparent 42%)",
          }}
        />

        {/* =============================================================== */}
        {/* LEFT CONTENT                                                      */}
        {/* =============================================================== */}

        <div
          data-pulse-hero-content
          className={styles.content}
        >
          {/* ------------------------------------------------------------- */}
          {/* BADGE                                                          */}
          {/* ------------------------------------------------------------- */}

          <div
            className={styles.badge}
            style={{
              display: "inline-flex",
              marginBottom: "15px",
            }}
          >
            <span
              className={styles.badgeIcon}
              aria-hidden="true"
            >
              <IconSparkles
                size={14}
                stroke={2}
              />
            </span>

            <span>
              AI Broadcast
              Command Center
            </span>

            <span
              className={styles.liveIndicator}
            >
              <span
                className={styles.liveDot}
                aria-hidden="true"
              />

              LIVE
            </span>
          </div>

          {/* ------------------------------------------------------------- */}
          {/* TITLE                                                           */}
          {/* ------------------------------------------------------------- */}

          <h2
            id="hero-title"
            data-pulse-hero-title
            className={styles.title}
          >
            <span
              style={{
                display: "block",
                color: "#f7f7ff",
                background: "none",
                backgroundImage: "none",
                WebkitTextFillColor:
                  "#f7f7ff",
              }}
            >
              Intelligent Broadcasting
            </span>

            <span
              style={{
                display: "block",
                marginTop: "2px",
                color: "#8761ff",
                background: "none",
                backgroundImage: "none",
                WebkitTextFillColor:
                  "#8761ff",
                textShadow:
                  "0 0 26px rgba(116,82,255,0.24)",
              }}
            >
              ⚡ Powered by AI
            </span>

            <span
              style={{
                display: "block",
                marginTop: "5px",
                fontSize: "0.27em",
                lineHeight: "1.2",
                fontWeight: 500,
                letterSpacing: "0.01em",
                color:
                  "rgba(255,255,255,0.48)",
                background: "none",
                backgroundImage: "none",
                WebkitTextFillColor:
                  "rgba(255,255,255,0.48)",
              }}
            >
              Developed with ❤️ by Mr. Firdos Ansari
            </span>
          </h2>

          {/* ------------------------------------------------------------- */}
          {/* DESCRIPTION                                                     */}
          {/* ------------------------------------------------------------- */}

          <p
            data-pulse-description
            className={styles.description}
          >
            Monitor live operations
            automate broadcast
            workflows and let AI
            handle the complexity of
            your streaming
            infrastructure.
          </p>

          {/* ------------------------------------------------------------- */}
          {/* ACTIONS                                                        */}
          {/* ------------------------------------------------------------- */}

          <div
            className={styles.actions}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              gap: "9px",
              margin: 0,
              padding: 0,
            }}
          >
            <button
              type="button"
              className={
                styles.primaryAction
              }
              onClick={
                handleCreateBroadcast
              }
            >
              <IconBroadcast
                size={16}
                stroke={2}
                aria-hidden="true"
              />

              <span>
                Create Broadcast
              </span>

              <IconArrowUpRight
                size={15}
                stroke={2}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              className={
                styles.secondaryAction
              }
              onClick={
                handleOpenAIStudio
              }
            >
              <IconWand
                size={16}
                stroke={2}
                aria-hidden="true"
              />

              <span>
                Open AI Studio
              </span>
            </button>
          </div>
        </div>

        {/* =============================================================== */}
        {/* LIVE NOW CARD                                                    */}
        {/* =============================================================== */}

        <div
          data-pulse-live-card
          className={styles.metrics}
          aria-label="Live broadcast status"
        >
          {/* ------------------------------------------------------------- */}
          {/* HEADER                                                          */}
          {/* ------------------------------------------------------------- */}

          <div
            className={
              styles.metricHeader
            }
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent:
                "space-between",
            }}
          >
            <span
              className={
                styles.metricLabel
              }
              style={{
                fontSize: "8px",
                letterSpacing:
                  "0.11em",
              }}
            >
              LIVE NOW
            </span>

            <span
              className={styles.status}
              style={{
                fontSize: "7px",
              }}
            >
              <span
                className={
                  styles.statusDot
                }
                aria-hidden="true"
              />

              Operational
            </span>
          </div>

          {/* ------------------------------------------------------------- */}
          {/* LIVE COUNT                                                      */}
          {/* ------------------------------------------------------------- */}

          <div
            className={
              styles.metricValue
            }
          >
            24
          </div>

          {/* ------------------------------------------------------------- */}
          {/* DESCRIPTION                                                     */}
          {/* ------------------------------------------------------------- */}

          <div
            className={
              styles.metricDescription
            }
          >
            active streams across your
            workspace
          </div>

          {/* ------------------------------------------------------------- */}
          {/* ACTIVITY BARS                                                   */}
          {/* ------------------------------------------------------------- */}

          <div
            className={styles.activity}
            aria-hidden="true"
          >
            {Array.from(
              {
                length: 14,
              },
              (_, index) => (
                <span
                  key={`activity-${index}`}
                  className={
                    styles.activityBar
                  }
                  style={{
                    animationDelay:
                      `${index * 65}ms`,
                  }}
                />
              ),
            )}
          </div>
        </div>
      </section>
    </>
  );
}