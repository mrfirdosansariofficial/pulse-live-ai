import {
  IconBell,
  IconChevronDown,
  IconCommand,
  IconSearch,
  IconSun,
} from "@tabler/icons-react";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type ReactElement,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";

import styles from "./Header.module.css";

export default function Header(): ReactElement {
  const location = useLocation();
  const navigate = useNavigate();

  const searchWrapperRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notificationsOpen, setNotificationsOpen] =
    useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery("");
  };

  const openSearch = () => {
    setSearchOpen(true);
    setNotificationsOpen(false);
    setProfileOpen(false);

    window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 0);
  };

  useEffect(() => {
    const handleKeyboardShortcut = (event: KeyboardEvent) => {
      const isSearchShortcut =
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k";

      if (isSearchShortcut) {
        event.preventDefault();
        openSearch();
        return;
      }

      if (event.key === "Escape" && searchOpen) {
        event.preventDefault();
        closeSearch();
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyboardShortcut,
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyboardShortcut,
      );
    };
  }, [searchOpen]);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!searchOpen) {
        return;
      }

      const target = event.target;

      if (
        target instanceof Node &&
        searchWrapperRef.current?.contains(target)
      ) {
        return;
      }

      closeSearch();
    };

    document.addEventListener(
      "pointerdown",
      handlePointerDown,
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handlePointerDown,
      );
    };
  }, [searchOpen]);

  const handleSearchChange = (
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    setSearchQuery(event.target.value);
  };

  const handleSearchBlur = () => {
    if (!searchQuery.trim()) {
      window.setTimeout(() => {
        const activeElement = document.activeElement;

        if (
          activeElement !== searchInputRef.current &&
          !searchWrapperRef.current?.contains(activeElement)
        ) {
          closeSearch();
        }
      }, 0);
    }
  };

  const handleHome = () => {
    setSearchOpen(false);
    setSearchQuery("");
    setNotificationsOpen(false);
    setProfileOpen(false);

    if (location.pathname !== "/") {
      navigate("/");
    }
  };

  const handleNotifications = () => {
    setNotificationsOpen((current) => !current);
    setSearchOpen(false);
    setSearchQuery("");
    setProfileOpen(false);
  };

  const handleProfile = () => {
    setProfileOpen((current) => !current);
    setSearchOpen(false);
    setSearchQuery("");
    setNotificationsOpen(false);
  };

  const handleSettings = () => {
    setProfileOpen(false);
    navigate("/settings");
  };

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <div className={styles.breadcrumb}>
          <button
            type="button"
            className={styles.currentPage}
            onClick={handleHome}
            aria-label="Go to Home"
            aria-current={
              location.pathname === "/" ? "page" : undefined
            }
          >
            Home
          </button>
        </div>
      </div>

      <div className={styles.right}>
        <div
          ref={searchWrapperRef}
          className={`${styles.searchWrapper} ${
            searchOpen ? styles.searchWrapperOpen : ""
          }`}
        >
          {!searchOpen ? (
            <button
              type="button"
              className={styles.search}
              aria-label="Search workspace"
              aria-expanded={false}
              onClick={openSearch}
            >
              <IconSearch
                className={styles.searchIcon}
                size={18}
                stroke={1.9}
                aria-hidden="true"
              />

              <span className={styles.searchText}>
                Search anything...
              </span>

              <span
                className={styles.shortcut}
                aria-hidden="true"
              >
                <IconCommand size={12} stroke={2} />
                <span>K</span>
              </span>
            </button>
          ) : (
            <div className={styles.search}>
              <IconSearch
                className={styles.searchIcon}
                size={18}
                stroke={1.9}
                aria-hidden="true"
              />

              <input
                ref={searchInputRef}
                className={styles.searchInput}
                type="search"
                value={searchQuery}
                onChange={handleSearchChange}
                onBlur={handleSearchBlur}
                placeholder="Search workspace..."
                aria-label="Search workspace"
                autoComplete="off"
              />

              <button
                type="button"
                className={styles.searchShortcutActive}
                onClick={closeSearch}
                aria-label="Close search"
              >
                ESC
              </button>
            </div>
          )}
        </div>

        <button
          type="button"
          className={styles.iconButton}
          aria-label="Toggle theme"
          onClick={() => {
            document.documentElement.classList.toggle(
              "dark",
            );
          }}
        >
          <IconSun
            size={19}
            stroke={1.9}
            aria-hidden="true"
          />
        </button>

        <div className={styles.notificationWrapper}>
          <button
            type="button"
            className={styles.iconButton}
            aria-label="Notifications"
            aria-expanded={notificationsOpen}
            onClick={handleNotifications}
          >
            <IconBell
              size={19}
              stroke={1.9}
              aria-hidden="true"
            />

            <span
              className={styles.notificationDot}
              aria-hidden="true"
            />
          </button>

          {notificationsOpen && (
            <div className={styles.notificationPanel}>
              <div className={styles.panelHeader}>
                <span>Notifications</span>

                <span
                  className={styles.notificationCount}
                >
                  3
                </span>
              </div>

              <div className={styles.notificationItem}>
                <span
                  className={styles.notificationStatus}
                />

                <div>
                  <strong>Broadcast is live</strong>
                  <p>
                    Global Product Launch 2026 is
                    streaming.
                  </p>
                </div>
              </div>

              <div className={styles.notificationItem}>
                <span
                  className={styles.notificationStatus}
                />

                <div>
                  <strong>AI workflow completed</strong>
                  <p>
                    Broadcast optimization finished
                    successfully.
                  </p>
                </div>
              </div>

              <div className={styles.notificationItem}>
                <span
                  className={styles.notificationStatus}
                />

                <div>
                  <strong>Scheduled broadcast</strong>
                  <p>
                    AI Infrastructure Deep Dive starts
                    tomorrow.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div
          className={styles.divider}
          aria-hidden="true"
        />

        <div className={styles.profileWrapper}>
          <button
            type="button"
            className={styles.profile}
            aria-label="Open account menu"
            aria-expanded={profileOpen}
            onClick={handleProfile}
          >
            <span
              className={styles.avatar}
              aria-hidden="true"
            >
              FA
            </span>

            <span className={styles.profileInfo}>
              <span className={styles.profileName}>
                Mr Firdos
              </span>

              <span className={styles.profileRole}>
                Administrator
              </span>
            </span>

            <IconChevronDown
              className={styles.profileChevron}
              size={16}
              stroke={1.9}
              aria-hidden="true"
            />
          </button>

          {profileOpen && (
            <div className={styles.profileMenu}>
              <div className={styles.profileMenuHeader}>
                <span className={styles.menuAvatar}>
                  FA
                </span>

                <div>
                  <strong>Mr Firdos</strong>
                  <span>Administrator</span>
                </div>
              </div>

              <button
                type="button"
                className={styles.profileMenuItem}
                onClick={handleSettings}
              >
                <span>Settings</span>
              </button>

              <button
                type="button"
                className={styles.profileMenuItem}
                onClick={() => setProfileOpen(false)}
              >
                <span>Close menu</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}