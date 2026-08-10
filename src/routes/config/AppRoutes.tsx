import {
  lazy,
  Suspense,
  type ReactElement,
} from "react";

import {
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

/* ============================================================================
 * LAZY-LOADED PAGES
 * ========================================================================== */

/* --------------------------------------------------------------------------
 * Marketplace
 * -------------------------------------------------------------------------- */

const Marketplace = lazy(
  () =>
    import(
      "../../pages/Marketplace/Marketplace"
    ),
);

/* --------------------------------------------------------------------------
 * Dashboard
 * -------------------------------------------------------------------------- */

const Activity = lazy(
  () =>
    import(
      "../../pages/Activity/Activity"
    ),
);

const AIStudio = lazy(
  () =>
    import(
      "../../pages/AIStudio/AIStudio"
    ),
);

const Analytics = lazy(
  () =>
    import(
      "../../pages/Analytics/Analytics"
    ),
);

const Broadcasts = lazy(
  () =>
    import(
      "../../pages/Broadcasts/Broadcasts"
    ),
);

const Calendar = lazy(
  () =>
    import(
      "../../pages/Calendar/Calendar"
    ),
);

const CreateBroadcast = lazy(
  () =>
    import(
      "../../pages/CreateBroadcast/CreateBroadcast"
    ),
);

const Integrations = lazy(
  () =>
    import(
      "../../pages/Integrations/Integrations"
    ),
);

const Media = lazy(
  () =>
    import(
      "../../pages/Media/Media"
    ),
);

const Organizations = lazy(
  () =>
    import(
      "../../pages/Organizations/Organizations"
    ),
);

const Overview = lazy(
  () =>
    import(
      "../../pages/Overview/Overview"
    ),
);

const Reports = lazy(
  () =>
    import(
      "../../pages/Reports/Reports"
    ),
);

const Settings = lazy(
  () =>
    import(
      "../../pages/Settings/Settings"
    ),
);

/* --------------------------------------------------------------------------
 * Layout
 * -------------------------------------------------------------------------- */

const DashboardLayout = lazy(
  () =>
    import(
      "../../layouts/DashboardLayout/DashboardLayout"
    ),
);

/* ============================================================================
 * ROUTE LOADING FALLBACK
 * ========================================================================== */

function RouteLoading(): ReactElement {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      style={{
        minHeight: "100%",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:
          "linear-gradient(180deg, #050814 0%, #080b18 100%)",
        color: "#ffffff",
        fontFamily:
          "Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          padding: "12px 16px",
          border:
            "1px solid rgba(255,255,255,0.08)",
          borderRadius: "12px",
          background:
            "rgba(255,255,255,0.035)",
          boxShadow:
            "0 12px 40px rgba(0,0,0,0.24)",
          backdropFilter:
            "blur(14px)",
        }}
      >
        <span
          aria-hidden="true"
          style={{
            width: "14px",
            height: "14px",
            flex: "0 0 14px",
            borderRadius: "50%",
            border:
              "2px solid rgba(255,255,255,0.18)",
            borderTopColor:
              "#7c5cff",
            animation:
              "pulseLiveRouteSpin 0.8s linear infinite",
          }}
        />

        <span
          style={{
            fontSize: "13px",
            fontWeight: 500,
            letterSpacing:
              "-0.01em",
            color:
              "rgba(255,255,255,0.78)",
          }}
        >
          Loading...
        </span>
      </div>

      <style>
        {`
          @keyframes pulseLiveRouteSpin {
            from {
              transform: rotate(0deg);
            }

            to {
              transform: rotate(360deg);
            }
          }
        `}
      </style>
    </div>
  );
}

/* ============================================================================
 * APPLICATION ROUTES
 * ========================================================================== */

export default function AppRoutes(): ReactElement {
  return (
    <Suspense
      fallback={<RouteLoading />}
    >
      <Routes>
        {/* ==================================================================
         * MARKETPLACE
         * ================================================================== */}

        <Route
          path="/marketplace"
          element={
            <Marketplace />
          }
        />

        {/* ==================================================================
         * DASHBOARD
         * ================================================================== */}

        <Route
          element={
            <DashboardLayout />
          }
        >
          {/* --------------------------------------------------------------
           * Dashboard Home
           * -------------------------------------------------------------- */}

          <Route
            index
            element={
              <Overview />
            }
          />

          {/* --------------------------------------------------------------
           * Broadcasts
           * -------------------------------------------------------------- */}

          <Route
            path="/broadcasts"
            element={
              <Broadcasts />
            }
          />

          <Route
            path="/broadcasts/create"
            element={
              <CreateBroadcast />
            }
          />

          {/* --------------------------------------------------------------
           * AI
           * -------------------------------------------------------------- */}

          <Route
            path="/ai-studio"
            element={
              <AIStudio />
            }
          />

          {/* --------------------------------------------------------------
           * Analytics
           * -------------------------------------------------------------- */}

          <Route
            path="/analytics"
            element={
              <Analytics />
            }
          />

          <Route
            path="/reports"
            element={
              <Reports />
            }
          />

          {/* --------------------------------------------------------------
           * Operations
           * -------------------------------------------------------------- */}

          <Route
            path="/calendar"
            element={
              <Calendar />
            }
          />

          <Route
            path="/activity"
            element={
              <Activity />
            }
          />

          {/* --------------------------------------------------------------
           * Workspace
           * -------------------------------------------------------------- */}

          <Route
            path="/organizations"
            element={
              <Organizations />
            }
          />

          <Route
            path="/media"
            element={
              <Media />
            }
          />

          <Route
            path="/integrations"
            element={
              <Integrations />
            }
          />

          {/* --------------------------------------------------------------
           * Settings
           * -------------------------------------------------------------- */}

          <Route
            path="/settings"
            element={
              <Settings />
            }
          />
        </Route>

        {/* ==================================================================
         * FALLBACK
         * ================================================================== */}

        <Route
          path="*"
          element={
            <Navigate
              to="/"
              replace
            />
          }
        />
      </Routes>
    </Suspense>
  );
}