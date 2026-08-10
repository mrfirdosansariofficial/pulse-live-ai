import {
  IconBrain,
  IconChevronRight,
  IconCircleCheck,
  IconCpu,
  IconSparkles,
} from "@tabler/icons-react";
import type { ReactElement } from "react";

import styles from "./AIStatus.module.css";

type Agent = {
  name: string;
  description: string;
  status: "Operational" | "Processing";
  icon: ReactElement;
};

const agents: Agent[] = [
  {
    name: "Broadcast Intelligence",
    description: "Real-time stream analysis",
    status: "Operational",
    icon: <IconBrain size={18} stroke={1.9} />,
  },
  {
    name: "Automation Engine",
    description: "Workflow orchestration",
    status: "Operational",
    icon: <IconSparkles size={18} stroke={1.9} />,
  },
  {
    name: "Stream Processing",
    description: "Live media processing",
    status: "Processing",
    icon: <IconCpu size={18} stroke={1.9} />,
  },
];

export default function AIStatus(): ReactElement {
  return (
    <section
      className={styles.card}
      aria-labelledby="ai-status-title"
    >
      <div className={styles.header}>
        <div>
          <span className={styles.eyebrow}>AI SYSTEM</span>

          <h2 id="ai-status-title" className={styles.title}>
            AI Status
          </h2>
        </div>

        <span className={styles.overallStatus}>
          <span
            className={styles.statusDot}
            aria-hidden="true"
          />
          All systems operational
        </span>
      </div>

      <div className={styles.agents}>
        {agents.map((agent) => (
          <div className={styles.agent} key={agent.name}>
            <div
              className={styles.agentIcon}
              aria-hidden="true"
            >
              {agent.icon}
            </div>

            <div className={styles.agentContent}>
              <div className={styles.agentTop}>
                <h3 className={styles.agentName}>
                  {agent.name}
                </h3>

                <span
                  className={`${styles.agentStatus} ${
                    agent.status === "Processing"
                      ? styles.processing
                      : styles.operational
                  }`}
                >
                  {agent.status === "Operational" ? (
                    <IconCircleCheck
                      size={13}
                      stroke={2}
                      aria-hidden="true"
                    />
                  ) : (
                    <span
                      className={styles.processingDot}
                      aria-hidden="true"
                    />
                  )}

                  {agent.status}
                </span>
              </div>

              <p className={styles.description}>
                {agent.description}
              </p>
            </div>

            <button
              type="button"
              className={styles.action}
              aria-label={`View ${agent.name}`}
            >
              <IconChevronRight
                size={17}
                stroke={1.8}
                aria-hidden="true"
              />
            </button>
          </div>
        ))}
      </div>

      <div className={styles.footer}>
        <span>
          12 AI agents active across your workspace
        </span>

        <span className={styles.footerStatus}>
          <span
            className={styles.footerDot}
            aria-hidden="true"
          />
          99.98% uptime
        </span>
      </div>
    </section>
  );
}