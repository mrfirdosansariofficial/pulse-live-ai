import {
  IconChevronLeft,
  IconChevronRight,
  IconClock,
  IconVideo,
} from "@tabler/icons-react";
import { useMemo, useState, type ReactElement } from "react";

import styles from "./Calendar.module.css";

type CalendarEvent = {
  id: number;
  title: string;
  platform: string;
  status: "Live" | "Scheduled" | "Completed";
  date: string;
  time: string;
};

const calendarEvents: CalendarEvent[] = [
  {
    id: 1,
    title: "Global Product Launch 2026",
    platform: "YouTube Live",
    status: "Live",
    date: "2026-08-09",
    time: "Live now",
  },
  {
    id: 2,
    title: "AI Infrastructure Deep Dive",
    platform: "LinkedIn Live",
    status: "Scheduled",
    date: "2026-08-09",
    time: "10:30 AM",
  },
  {
    id: 3,
    title: "Creator Economy Summit",
    platform: "Twitch",
    status: "Scheduled",
    date: "2026-08-10",
    time: "2:00 PM",
  },
  {
    id: 4,
    title: "Weekly Product Update",
    platform: "YouTube Live",
    status: "Completed",
    date: "2026-08-07",
    time: "4:00 PM",
  },
  {
    id: 5,
    title: "Engineering Town Hall",
    platform: "Custom RTMP",
    status: "Completed",
    date: "2026-08-06",
    time: "6:30 PM",
  },
];

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const weekdayNames = [
  "Sun",
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
];

function getCalendarDays(year: number, month: number): Date[] {
  const firstDay = new Date(year, month, 1);
  const startDay = firstDay.getDay();

  const firstCalendarDate = new Date(
    year,
    month,
    1 - startDay,
  );

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(firstCalendarDate);

    date.setDate(firstCalendarDate.getDate() + index);

    return date;
  });
}

function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function isSameDay(first: Date, second: Date): boolean {
  return (
    first.getFullYear() === second.getFullYear() &&
    first.getMonth() === second.getMonth() &&
    first.getDate() === second.getDate()
  );
}

export default function Calendar(): ReactElement {
  const initialDate = new Date(2026, 7, 9);

  const [currentDate, setCurrentDate] =
    useState(initialDate);

  const [selectedDate, setSelectedDate] =
    useState(initialDate);

  const calendarDays = useMemo(
    () =>
      getCalendarDays(
        currentDate.getFullYear(),
        currentDate.getMonth(),
      ),
    [currentDate],
  );

  const eventsByDate = useMemo(() => {
    return calendarEvents.reduce<
      Record<string, CalendarEvent[]>
    >((result, event) => {
      if (!result[event.date]) {
        result[event.date] = [];
      }

      result[event.date].push(event);

      return result;
    }, {});
  }, []);

  const selectedDateKey =
    formatDateKey(selectedDate);

  const selectedEvents =
    eventsByDate[selectedDateKey] ?? [];

  const goToPreviousMonth = () => {
    setCurrentDate(
      (previousDate) =>
        new Date(
          previousDate.getFullYear(),
          previousDate.getMonth() - 1,
          1,
        ),
    );
  };

  const goToNextMonth = () => {
    setCurrentDate(
      (previousDate) =>
        new Date(
          previousDate.getFullYear(),
          previousDate.getMonth() + 1,
          1,
        ),
    );
  };

  const goToToday = () => {
    const today = new Date(2026, 7, 9);

    setCurrentDate(today);
    setSelectedDate(today);
  };

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerCopy}>
          <span className={styles.eyebrow}>
            Broadcast operations
          </span>

          <h1 className={styles.title}>
            Broadcast Calendar
          </h1>

          <p className={styles.subtitle}>
            View scheduled, live, and completed broadcasts
            across your workspace.
          </p>
        </div>

        <button
          type="button"
          className={styles.todayButton}
          onClick={goToToday}
        >
          Today
        </button>
      </header>

      <section
        className={styles.calendarCard}
        aria-label="Broadcast calendar"
      >
        <div className={styles.calendarToolbar}>
          <div className={styles.monthNavigation}>
            <button
              type="button"
              className={styles.navigationButton}
              onClick={goToPreviousMonth}
              aria-label="Previous month"
            >
              <IconChevronLeft
                size={18}
                stroke={1.9}
                aria-hidden="true"
              />
            </button>

            <h2 className={styles.monthTitle}>
              {monthNames[currentDate.getMonth()]}{" "}
              {currentDate.getFullYear()}
            </h2>

            <button
              type="button"
              className={styles.navigationButton}
              onClick={goToNextMonth}
              aria-label="Next month"
            >
              <IconChevronRight
                size={18}
                stroke={1.9}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        <div className={styles.calendarGrid}>
          {weekdayNames.map((weekday) => (
            <span
              key={weekday}
              className={styles.weekday}
            >
              {weekday}
            </span>
          ))}

          {calendarDays.map((date) => {
            const dateKey = formatDateKey(date);
            const events =
              eventsByDate[dateKey] ?? [];

            const isCurrentMonth =
              date.getMonth() ===
              currentDate.getMonth();

            const isSelected = isSameDay(
              date,
              selectedDate,
            );

            const isToday = isSameDay(
              date,
              new Date(2026, 7, 9),
            );

            const dayClassName = [
              styles.dayButton,
              isSelected ? styles.selectedDay : "",
              isToday ? styles.todayDay : "",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <button
                type="button"
                key={dateKey}
                className={dayClassName}
                aria-label={`${date.toLocaleDateString(
                  "en-US",
                  {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  },
                )}${
                  events.length > 0
                    ? `, ${events.length} broadcast${
                        events.length > 1
                          ? "s"
                          : ""
                      }`
                    : ""
                }`}
                aria-pressed={isSelected}
                disabled={!isCurrentMonth}
                onClick={() => setSelectedDate(date)}
              >
                <span
                  className={[
                    styles.dayNumber,
                    isToday
                      ? styles.todayNumber
                      : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  {date.getDate()}
                </span>

                {events.length > 0 && (
                  <span className={styles.dayEvents}>
                    {events
                      .slice(0, 2)
                      .map((event) => (
                        <span
                          key={event.id}
                          className={styles.event}
                        >
                          <IconVideo
                            size={12}
                            stroke={1.9}
                            aria-hidden="true"
                          />

                          <span
                            className={
                              styles.eventTitle
                            }
                          >
                            {event.title}
                          </span>
                        </span>
                      ))}

                    {events.length > 2 && (
                      <span
                        className={
                          styles.moreEvents
                        }
                      >
                        +{events.length - 2} more
                      </span>
                    )}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      <aside
        className={styles.selectedDatePanel}
        aria-label="Selected date broadcasts"
      >
        <div className={styles.selectedDateHeader}>
          <div>
            <span
              className={styles.selectedDateLabel}
            >
              Selected date
            </span>

            <h2
              className={styles.selectedDateTitle}
            >
              {selectedDate.toLocaleDateString(
                "en-US",
                {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                },
              )}
            </h2>
          </div>
        </div>

        {selectedEvents.length > 0 ? (
          <div className={styles.eventList}>
            {selectedEvents.map((event) => (
              <article
                key={event.id}
                className={styles.eventCard}
              >
                <div
                  className={styles.eventIcon}
                  aria-hidden="true"
                >
                  <IconVideo
                    size={17}
                    stroke={1.9}
                  />
                </div>

                <div
                  className={styles.eventContent}
                >
                  <h3
                    className={
                      styles.eventCardTitle
                    }
                  >
                    {event.title}
                  </h3>

                  <p
                    className={styles.eventMeta}
                  >
                    {event.platform} ·{" "}
                    {event.status}
                  </p>

                  <span
                    className={styles.eventTime}
                  >
                    <IconClock
                      size={13}
                      stroke={1.9}
                      aria-hidden="true"
                    />

                    {event.time}
                  </span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <h3
              className={styles.emptyTitle}
            >
              No broadcasts scheduled
            </h3>

            <p
              className={
                styles.emptyDescription
              }
            >
              There are no broadcasts for this
              date.
            </p>
          </div>
        )}
      </aside>
    </main>
  );
}