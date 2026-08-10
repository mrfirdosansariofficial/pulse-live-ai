import {
  IconBell,
  IconBroadcast,
  IconCheck,
  IconChevronRight,
  IconCloud,
  IconDatabase,
  IconDeviceFloppy,
  IconKey,
  IconLock,
  IconMail,
  IconPalette,
  IconPlayerPlay,
  IconRefresh,
  IconSettings,
  IconShieldCheck,
  IconUser,
  IconWorld,
} from "@tabler/icons-react";
import { useState, type ReactElement } from "react";

import styles from "./Settings.module.css";

type SettingsSection =
  | "General"
  | "Workspace"
  | "Broadcast"
  | "Notifications"
  | "Security"
  | "Integrations";

export default function Settings(): ReactElement {
  const [activeSection, setActiveSection] =
    useState<SettingsSection>("General");

  const [workspaceName, setWorkspaceName] =
    useState("PulseLive AI");

  const [timezone, setTimezone] =
    useState("Asia/Kolkata");

  const [language, setLanguage] =
    useState("English");

  const [autoSave, setAutoSave] = useState(true);
  const [emailNotifications, setEmailNotifications] =
    useState(true);
  const [broadcastAlerts, setBroadcastAlerts] =
    useState(true);
  const [aiNotifications, setAiNotifications] =
    useState(true);
  const [twoFactor, setTwoFactor] = useState(false);
  const [saved, setSaved] = useState(false);

  const sections: Array<{
    id: SettingsSection;
    label: string;
    description: string;
    icon: ReactElement;
  }> = [
    {
      id: "General",
      label: "General",
      description: "Workspace preferences",
      icon: <IconSettings size={17} stroke={1.8} />,
    },
    {
      id: "Workspace",
      label: "Workspace",
      description: "Identity and access",
      icon: <IconCloud size={17} stroke={1.8} />,
    },
    {
      id: "Broadcast",
      label: "Broadcast",
      description: "Streaming defaults",
      icon: <IconBroadcast size={17} stroke={1.8} />,
    },
    {
      id: "Notifications",
      label: "Notifications",
      description: "Alerts and updates",
      icon: <IconBell size={17} stroke={1.8} />,
    },
    {
      id: "Security",
      label: "Security",
      description: "Account protection",
      icon: <IconShieldCheck size={17} stroke={1.8} />,
    },
    {
      id: "Integrations",
      label: "Integrations",
      description: "Connected services",
      icon: <IconDatabase size={17} stroke={1.8} />,
    },
  ];

  const handleSave = () => {
    setSaved(true);

    window.setTimeout(() => {
      setSaved(false);
    }, 2200);
  };

  const renderGeneral = () => (
    <>
      <section className={styles.settingCard}>
        <div className={styles.settingCardHeader}>
          <h2 className={styles.settingCardTitle}>
            General preferences
          </h2>
          <p className={styles.settingCardDescription}>
            Configure the default experience for your
            PulseLive AI workspace.
          </p>
        </div>

        <div className={styles.settingField}>
          <div className={styles.fieldInfo}>
            <span className={styles.fieldLabel}>
              Language
            </span>
            <span className={styles.fieldDescription}>
              Choose the language used throughout the
              workspace interface.
            </span>
          </div>

          <div className={styles.fieldControl}>
            <select
              className={styles.select}
              value={language}
              onChange={(event) =>
                setLanguage(event.target.value)
              }
            >
              <option>English</option>
              <option>Hindi</option>
              <option>Spanish</option>
              <option>French</option>
              <option>Arabic</option>
            </select>
          </div>
        </div>

        <div className={styles.settingField}>
          <div className={styles.fieldInfo}>
            <span className={styles.fieldLabel}>
              Timezone
            </span>
            <span className={styles.fieldDescription}>
              Used for scheduled broadcasts, reports, and
              activity timestamps.
            </span>
          </div>

          <div className={styles.fieldControl}>
            <select
              className={styles.select}
              value={timezone}
              onChange={(event) =>
                setTimezone(event.target.value)
              }
            >
              <option value="Asia/Kolkata">
                Asia/Kolkata (IST)
              </option>
              <option value="UTC">UTC</option>
              <option value="America/New_York">
                America/New_York (ET)
              </option>
              <option value="America/Los_Angeles">
                America/Los_Angeles (PT)
              </option>
              <option value="Europe/London">
                Europe/London
              </option>
              <option value="Asia/Dubai">
                Asia/Dubai
              </option>
            </select>
          </div>
        </div>

        <div className={styles.settingField}>
          <div className={styles.fieldInfo}>
            <span className={styles.fieldLabel}>
              Automatic saving
            </span>
            <span className={styles.fieldDescription}>
              Automatically save supported workspace
              changes as you work.
            </span>
          </div>

          <div className={styles.fieldControl}>
            <button
              type="button"
              className={styles.settingToggle}
              aria-pressed={autoSave}
              onClick={() =>
                setAutoSave((current) => !current)
              }
            >
              {autoSave ? "Enabled" : "Disabled"}
            </button>
          </div>
        </div>
      </section>

      <section className={styles.settingCard}>
        <div className={styles.settingCardHeader}>
          <h2 className={styles.settingCardTitle}>
            Appearance
          </h2>
          <p className={styles.settingCardDescription}>
            Control the visual presentation of your
            workspace.
          </p>
        </div>

        <button
          type="button"
          className={styles.themeButton}
        >
          <span className={styles.themeButtonIcon}>
            <IconPalette size={18} stroke={1.8} />
          </span>

          <span className={styles.themeButtonContent}>
            <span className={styles.themeButtonTitle}>
              Theme
            </span>
            <span className={styles.themeButtonDescription}>
              Theme preferences are available from the
              workspace header.
            </span>
          </span>

          <IconChevronRight size={17} stroke={1.8} />
        </button>
      </section>
    </>
  );

  const renderWorkspace = () => (
    <>
      <section className={styles.settingCard}>
        <div className={styles.settingCardHeader}>
          <h2 className={styles.settingCardTitle}>
            Workspace identity
          </h2>
          <p className={styles.settingCardDescription}>
            Manage the basic identity and information
            displayed for your workspace.
          </p>
        </div>

        <div className={styles.settingField}>
          <div className={styles.fieldInfo}>
            <span className={styles.fieldLabel}>
              Workspace name
            </span>
            <span className={styles.fieldDescription}>
              This name is visible across your PulseLive AI
              workspace.
            </span>
          </div>

          <div className={styles.fieldControl}>
            <input
              className={styles.input}
              type="text"
              value={workspaceName}
              onChange={(event) =>
                setWorkspaceName(event.target.value)
              }
              maxLength={80}
            />
          </div>
        </div>

        <div className={styles.settingField}>
          <div className={styles.fieldInfo}>
            <span className={styles.fieldLabel}>
              Workspace ID
            </span>
            <span className={styles.fieldDescription}>
              Your unique workspace identifier.
            </span>
          </div>

          <div className={styles.fieldControl}>
            <div className={styles.codeValue}>
              <code>PL-AI-WS-2026</code>
            </div>
          </div>
        </div>

        <div className={styles.settingField}>
          <div className={styles.fieldInfo}>
            <span className={styles.fieldLabel}>
              Workspace status
            </span>
            <span className={styles.fieldDescription}>
              Current operational status of this workspace.
            </span>
          </div>

          <div className={styles.fieldControl}>
            <div className={styles.statusValue}>
              <IconCheck size={14} stroke={2} />
              Active
            </div>
          </div>
        </div>
      </section>

      <section className={styles.settingCard}>
        <div className={styles.settingCardHeader}>
          <h2 className={styles.settingCardTitle}>
            Workspace access
          </h2>
          <p className={styles.settingCardDescription}>
            Configure who can access workspace resources.
          </p>
        </div>

        <button
          type="button"
          className={styles.sectionButton}
        >
          <span className={styles.sectionButtonIcon}>
            <IconUser size={18} stroke={1.8} />
          </span>

          <span className={styles.sectionButtonContent}>
            <span className={styles.sectionButtonTitle}>
              Members and roles
            </span>
            <span
              className={styles.sectionButtonDescription}
            >
              Manage administrators, operators, and team
              permissions.
            </span>
          </span>

          <IconChevronRight size={17} stroke={1.8} />
        </button>
      </section>
    </>
  );

  const renderBroadcast = () => (
    <>
      <section className={styles.settingCard}>
        <div className={styles.settingCardHeader}>
          <h2 className={styles.settingCardTitle}>
            Broadcast defaults
          </h2>
          <p className={styles.settingCardDescription}>
            Configure defaults used when creating new
            broadcasts.
          </p>
        </div>

        <div className={styles.settingField}>
          <div className={styles.fieldInfo}>
            <span className={styles.fieldLabel}>
              Default stream quality
            </span>
            <span className={styles.fieldDescription}>
              The default quality applied to new broadcast
              configurations.
            </span>
          </div>

          <div className={styles.fieldControl}>
            <select
              className={styles.select}
              defaultValue="1080p"
            >
              <option value="1080p">
                Full HD · 1080p
              </option>
              <option value="720p">
                HD · 720p
              </option>
              <option value="1440p">
                2K · 1440p
              </option>
              <option value="2160p">
                4K · 2160p
              </option>
            </select>
          </div>
        </div>

        <div className={styles.settingField}>
          <div className={styles.fieldInfo}>
            <span className={styles.fieldLabel}>
              Streaming latency
            </span>
            <span className={styles.fieldDescription}>
              Lower latency can improve real-time
              interaction but may require stronger network
              conditions.
            </span>
          </div>

          <div className={styles.fieldControl}>
            <select
              className={styles.select}
              defaultValue="standard"
            >
              <option value="standard">
                Standard
              </option>
              <option value="low">
                Low latency
              </option>
              <option value="ultra">
                Ultra low latency
              </option>
            </select>
          </div>
        </div>

        <div className={styles.settingField}>
          <div className={styles.fieldInfo}>
            <span className={styles.fieldLabel}>
              Automatic recording
            </span>
            <span className={styles.fieldDescription}>
              Automatically retain recordings for supported
              broadcasts.
            </span>
          </div>

          <div className={styles.fieldControl}>
            <button
              type="button"
              className={styles.settingToggle}
              aria-pressed={true}
            >
              Enabled
            </button>
          </div>
        </div>
      </section>

      <section className={styles.settingCard}>
        <div className={styles.settingCardHeader}>
          <h2 className={styles.settingCardTitle}>
            Broadcast destinations
          </h2>
          <p className={styles.settingCardDescription}>
            Manage default destination behavior.
          </p>
        </div>

        <button
          type="button"
          className={styles.sectionButton}
        >
          <span className={styles.sectionButtonIcon}>
            <IconPlayerPlay size={18} stroke={1.8} />
          </span>

          <span className={styles.sectionButtonContent}>
            <span className={styles.sectionButtonTitle}>
              Destination management
            </span>
            <span
              className={styles.sectionButtonDescription}
            >
              Configure YouTube, social, custom RTMP, and
              other streaming destinations.
            </span>
          </span>

          <IconChevronRight size={17} stroke={1.8} />
        </button>
      </section>
    </>
  );

  const renderNotifications = () => (
    <section className={styles.settingCard}>
      <div className={styles.settingCardHeader}>
        <h2 className={styles.settingCardTitle}>
          Notification preferences
        </h2>
        <p className={styles.settingCardDescription}>
          Choose which workspace events should generate
          notifications.
        </p>
      </div>

      <div className={styles.settingField}>
        <div className={styles.fieldInfo}>
          <span className={styles.fieldLabel}>
            Email notifications
          </span>
          <span className={styles.fieldDescription}>
            Receive important workspace notifications by
            email.
          </span>
        </div>

        <div className={styles.fieldControl}>
          <button
            type="button"
            className={styles.settingToggle}
            aria-pressed={emailNotifications}
            onClick={() =>
              setEmailNotifications(
                (current) => !current,
              )
            }
          >
            {emailNotifications
              ? "Enabled"
              : "Disabled"}
          </button>
        </div>
      </div>

      <div className={styles.settingField}>
        <div className={styles.fieldInfo}>
          <span className={styles.fieldLabel}>
            Broadcast alerts
          </span>
          <span className={styles.fieldDescription}>
            Receive alerts about live broadcasts, failures,
            and scheduled events.
          </span>
        </div>

        <div className={styles.fieldControl}>
          <button
            type="button"
            className={styles.settingToggle}
            aria-pressed={broadcastAlerts}
            onClick={() =>
              setBroadcastAlerts(
                (current) => !current,
              )
            }
          >
            {broadcastAlerts
              ? "Enabled"
              : "Disabled"}
          </button>
        </div>
      </div>

      <div className={styles.settingField}>
        <div className={styles.fieldInfo}>
          <span className={styles.fieldLabel}>
            AI workflow notifications
          </span>
          <span className={styles.fieldDescription}>
            Receive updates when AI workflows complete or
            require attention.
          </span>
        </div>

        <div className={styles.fieldControl}>
          <button
            type="button"
            className={styles.settingToggle}
            aria-pressed={aiNotifications}
            onClick={() =>
              setAiNotifications(
                (current) => !current,
              )
            }
          >
            {aiNotifications
              ? "Enabled"
              : "Disabled"}
          </button>
        </div>
      </div>
    </section>
  );

  const renderSecurity = () => (
    <>
      <section className={styles.settingCard}>
        <div className={styles.settingCardHeader}>
          <h2 className={styles.settingCardTitle}>
            Account security
          </h2>
          <p className={styles.settingCardDescription}>
            Protect your account and workspace access.
          </p>
        </div>

        <div className={styles.settingField}>
          <div className={styles.fieldInfo}>
            <span className={styles.fieldLabel}>
              Two-factor authentication
            </span>
            <span className={styles.fieldDescription}>
              Add an additional authentication step when
              signing in.
            </span>
          </div>

          <div className={styles.fieldControl}>
            <button
              type="button"
              className={styles.settingToggle}
              aria-pressed={twoFactor}
              onClick={() =>
                setTwoFactor((current) => !current)
              }
            >
              {twoFactor ? "Enabled" : "Disabled"}
            </button>
          </div>
        </div>

        <button
          type="button"
          className={styles.sectionButton}
        >
          <span className={styles.sectionButtonIcon}>
            <IconKey size={18} stroke={1.8} />
          </span>

          <span className={styles.sectionButtonContent}>
            <span className={styles.sectionButtonTitle}>
              API keys
            </span>
            <span
              className={styles.sectionButtonDescription}
            >
              Create and manage API credentials for
              authorized integrations.
            </span>
          </span>

          <IconChevronRight size={17} stroke={1.8} />
        </button>

        <button
          type="button"
          className={styles.sectionButton}
        >
          <span className={styles.sectionButtonIcon}>
            <IconLock size={18} stroke={1.8} />
          </span>

          <span className={styles.sectionButtonContent}>
            <span className={styles.sectionButtonTitle}>
              Sessions and devices
            </span>
            <span
              className={styles.sectionButtonDescription}
            >
              Review active sessions and connected devices.
            </span>
          </span>

          <IconChevronRight size={17} stroke={1.8} />
        </button>
      </section>

      <section className={styles.settingCard}>
        <div className={styles.settingCardHeader}>
          <h2 className={styles.settingCardTitle}>
            Security status
          </h2>
          <p className={styles.settingCardDescription}>
            Current protection status for your workspace.
          </p>
        </div>

        <div className={styles.securityStatus}>
          <div className={styles.securityIcon}>
            <IconShieldCheck
              size={20}
              stroke={1.8}
            />
          </div>

          <div className={styles.securityContent}>
            <span className={styles.securityTitle}>
              Workspace protection active
            </span>
            <span className={styles.securityDescription}>
              Authentication and workspace security controls
              are operating normally.
            </span>
          </div>
        </div>
      </section>
    </>
  );

  const renderIntegrations = () => (
    <>
      <section className={styles.settingCard}>
        <div className={styles.settingCardHeader}>
          <h2 className={styles.settingCardTitle}>
            Connected services
          </h2>
          <p className={styles.settingCardDescription}>
            Manage services connected to your PulseLive AI
            workspace.
          </p>
        </div>

        <button
          type="button"
          className={styles.sectionButton}
        >
          <span className={styles.sectionButtonIcon}>
            <IconWorld size={18} stroke={1.8} />
          </span>

          <span className={styles.sectionButtonContent}>
            <span className={styles.sectionButtonTitle}>
              Integration management
            </span>
            <span
              className={styles.sectionButtonDescription}
            >
              Connect, disconnect, and configure external
              services.
            </span>
          </span>

          <IconChevronRight size={17} stroke={1.8} />
        </button>

        <button
          type="button"
          className={styles.sectionButton}
        >
          <span className={styles.sectionButtonIcon}>
            <IconMail size={18} stroke={1.8} />
          </span>

          <span className={styles.sectionButtonContent}>
            <span className={styles.sectionButtonTitle}>
              Webhook configuration
            </span>
            <span
              className={styles.sectionButtonDescription}
            >
              Configure secure event delivery endpoints.
            </span>
          </span>

          <IconChevronRight size={17} stroke={1.8} />
        </button>
      </section>

      <section className={styles.settingCard}>
        <div className={styles.settingCardHeader}>
          <h2 className={styles.settingCardTitle}>
            Platform services
          </h2>
          <p className={styles.settingCardDescription}>
            Core services supporting your workspace.
          </p>
        </div>

        <div className={styles.serviceRow}>
          <div className={styles.serviceIcon}>
            <IconCloud size={19} stroke={1.8} />
          </div>

          <div className={styles.serviceInfo}>
            <span className={styles.serviceTitle}>
              PulseLive Cloud
            </span>
            <span className={styles.serviceDescription}>
              Operational
            </span>
          </div>

          <span className={styles.connectedBadge}>
            Connected
          </span>
        </div>

        <div className={styles.serviceRow}>
          <div className={styles.serviceIcon}>
            <IconDatabase size={19} stroke={1.8} />
          </div>

          <div className={styles.serviceInfo}>
            <span className={styles.serviceTitle}>
              Data services
            </span>
            <span className={styles.serviceDescription}>
              Operational
            </span>
          </div>

          <span className={styles.connectedBadge}>
            Connected
          </span>
        </div>
      </section>
    </>
  );

  const renderSection = () => {
    switch (activeSection) {
      case "Workspace":
        return renderWorkspace();

      case "Broadcast":
        return renderBroadcast();

      case "Notifications":
        return renderNotifications();

      case "Security":
        return renderSecurity();

      case "Integrations":
        return renderIntegrations();

      case "General":
      default:
        return renderGeneral();
    }
  };

  return (
    <main className={styles.page}>
      <header className={styles.pageHeader}>
        <div className={styles.pageHeaderContent}>
          <span className={styles.eyebrow}>
            Workspace configuration
          </span>

          <h1 className={styles.title}>Settings</h1>

          <p className={styles.subtitle}>
            Manage your PulseLive AI workspace,
            preferences, security, and connected services.
          </p>
        </div>

        <button
          type="button"
          className={styles.saveButton}
          onClick={handleSave}
        >
          {saved ? (
            <>
              <IconCheck size={16} stroke={2} />
              Saved
            </>
          ) : (
            <>
              <IconDeviceFloppy
                size={16}
                stroke={1.8}
              />
              Save changes
            </>
          )}
        </button>
      </header>

      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <div className={styles.accountCard}>
            <div className={styles.avatar}>FA</div>

            <div className={styles.accountInfo}>
              <span className={styles.accountName}>
                Mr Firdos
              </span>
              <span className={styles.accountRole}>
                Administrator
              </span>
            </div>
          </div>

          <nav
            className={styles.navigation}
            aria-label="Settings sections"
          >
            {sections.map((section) => {
              const isActive =
                activeSection === section.id;

              return (
                <button
                  key={section.id}
                  type="button"
                  className={`${styles.sidebarButton} ${
                    isActive
                      ? styles.activeSidebarButton
                      : ""
                  }`}
                  aria-current={
                    isActive ? "page" : undefined
                  }
                  onClick={() =>
                    setActiveSection(section.id)
                  }
                >
                  {section.icon}

                  <span
                    className={
                      styles.sidebarButtonContent
                    }
                  >
                    <span
                      className={
                        styles.sidebarButtonTitle
                      }
                    >
                      {section.label}
                    </span>

                    <span
                      className={
                        styles.sidebarButtonDescription
                      }
                    >
                      {section.description}
                    </span>
                  </span>

                  <IconChevronRight
                    size={15}
                    stroke={1.8}
                  />
                </button>
              );
            })}
          </nav>
        </aside>

        <div className={styles.content}>
          {renderSection()}
        </div>
      </div>

      <footer className={styles.pageFooter}>
        <div className={styles.footerStatus}>
          <IconRefresh size={16} stroke={1.8} />
          <span>
            Settings are saved securely for this workspace.
          </span>
        </div>

        <span className={styles.footerBrand}>
          PulseLive AI
        </span>
      </footer>
    </main>
  );
}