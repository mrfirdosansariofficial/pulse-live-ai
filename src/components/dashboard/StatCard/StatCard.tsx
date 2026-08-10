import type { ReactElement } from "react";

import styles from "./StatCard.module.css";

export type StatCardProps = {
  label: string;
  value: string;
  change: string;
};

export default function StatCard({
  label,
  value,
  change,
}: StatCardProps): ReactElement {
  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <span className={styles.label}>{label}</span>
        <span className={styles.change}>{change}</span>
      </div>

      <strong className={styles.value}>{value}</strong>
    </article>
  );
}