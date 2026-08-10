import {
  IconAlertCircle,
  IconArrowUpRight,
  IconBrain,
  IconBroadcast,
  IconCheck,
  IconClock,
  IconCommand,
  IconPlayerPlay,
  IconSparkles,
  IconWand,
  IconX,
} from "@tabler/icons-react";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactElement,
} from "react";

import {
  executeAIWorkflow,
  type AIWorkflowResponse,
} from "../../services/ai/aiService";
import styles from "./AIStudio.module.css";

type WorkflowStatus = "Completed" | "Running";

type Workflow = {
  id: number;
  title: string;
  description: string;
  status: WorkflowStatus;
  time: string;
};

const initialWorkflows: Workflow[] = [
  {
    id: 1,
    title: "Broadcast optimization",
    description:
      "AI optimized bitrate and streaming configuration.",
    status: "Completed",
    time: "2 min ago",
  },
  {
    id: 2,
    title: "Content moderation",
    description:
      "AI moderation rules are active for live streams.",
    status: "Running",
    time: "Running now",
  },
  {
    id: 3,
    title: "Audience intelligence",
    description:
      "Generated audience engagement recommendations.",
    status: "Completed",
    time: "18 min ago",
  },
];

const quickCommands = {
  optimize: "Optimize my live broadcast",
  audience: "Analyze my audience engagement",
  moderation: "Create an automated moderation workflow",
} as const;

export default function AIStudio(): ReactElement {
  const inputRef = useRef<HTMLInputElement>(null);

  const [command, setCommand] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [lastCommand, setLastCommand] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] =
    useState<AIWorkflowResponse | null>(null);

  const [workflows, setWorkflows] =
    useState<Workflow[]>(initialWorkflows);

  const [showAllActivity, setShowAllActivity] = useState(false);

  useEffect(() => {
    const handleKeyboardShortcut = (event: KeyboardEvent) => {
      const isCommandShortcut =
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k";

      if (!isCommandShortcut) {
        return;
      }

      event.preventDefault();

      if (!isRunning) {
        inputRef.current?.focus();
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
  }, [isRunning]);

  const runCommand = async (value: string) => {
    const trimmedCommand = value.trim();

    if (!trimmedCommand || isRunning) {
      return;
    }

    setError("");
    setResult(null);
    setLastCommand(trimmedCommand);
    setIsRunning(true);

    try {
      const response = await executeAIWorkflow({
        command: trimmedCommand,
      });

      setResult(response);

      setWorkflows((current) => [
        {
          id: Date.now(),
          title: response.title,
          description: response.description,
          status: "Completed",
          time: "Just now",
        },
        ...current.map((workflow) =>
          workflow.status === "Running"
            ? {
                ...workflow,
                status: "Completed" as const,
                time: "Just now",
              }
            : workflow,
        ),
      ]);
    } catch (workflowError) {
      const message =
        workflowError instanceof Error
          ? workflowError.message
          : "Unable to execute the AI workflow.";

      setError(message);
      setResult(null);
    } finally {
      setIsRunning(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedCommand = command.trim();

    if (!trimmedCommand) {
      setError("Enter a command before running AI.");
      inputRef.current?.focus();
      return;
    }

    void runCommand(trimmedCommand);
  };

  const selectQuickCommand = (value: string) => {
    if (isRunning) {
      return;
    }

    setError("");
    setResult(null);
    setCommand(value);
    inputRef.current?.focus();
  };

  const clearCommand = () => {
    if (isRunning) {
      return;
    }

    setCommand("");
    setError("");
    setResult(null);
    setLastCommand("");
    inputRef.current?.focus();
  };

  const visibleWorkflows = showAllActivity
    ? workflows
    : workflows.slice(0, 3);

  return (
    <main className={styles.page}>
      <header className={styles.pageHeader}>
        <div>
          <span className={styles.eyebrow}>AI Workspace</span>

          <h1 className={styles.title}>AI Studio</h1>

          <p className={styles.subtitle}>
            Control broadcast intelligence, automate workflows, and
            orchestrate your streaming operations with AI.
          </p>
        </div>

        <div className={styles.status}>
          <span
            className={styles.statusDot}
            aria-hidden="true"
          />
          AI systems operational
        </div>
      </header>

      <section className={styles.commandCard}>
        <div className={styles.commandHeader}>
          <div className={styles.commandIcon}>
            <IconBrain size={22} stroke={1.8} />
          </div>

          <div>
            <h2 className={styles.commandTitle}>
              AI Broadcast Assistant
            </h2>

            <p className={styles.commandDescription}>
              Tell AI what you want to accomplish and let it
              orchestrate the workflow.
            </p>
          </div>
        </div>

        <form
          className={styles.commandForm}
          onSubmit={handleSubmit}
        >
          <div className={styles.inputWrapper}>
            <IconCommand
              className={styles.inputIcon}
              size={18}
              stroke={1.8}
              aria-hidden="true"
            />

            <input
              ref={inputRef}
              type="text"
              value={command}
              onChange={(event) => {
                setCommand(event.target.value);
                setError("");
              }}
              placeholder="Ask AI to optimize, create, analyze, or automate..."
              aria-label="AI command"
              disabled={isRunning}
              maxLength={500}
            />

            {command && !isRunning ? (
              <button
                type="button"
                className={styles.inputHint}
                onClick={clearCommand}
                aria-label="Clear AI command"
              >
                <IconX size={14} stroke={2} />
              </button>
            ) : (
              <span className={styles.inputHint}>⌘ K</span>
            )}
          </div>

          <button
            type="submit"
            className={styles.runButton}
            disabled={!command.trim() || isRunning}
          >
            {isRunning ? (
              <>
                <IconPlayerPlay size={16} />
                Running
              </>
            ) : (
              <>
                <IconWand size={16} />
                Run with AI
              </>
            )}
          </button>
        </form>

        {error && (
          <div className={styles.commandResult}>
            <span className={styles.resultIcon}>
              <IconAlertCircle size={15} />
            </span>

            <div>
              <strong>AI workflow failed</strong>
              <p>{error}</p>
            </div>
          </div>
        )}

        {lastCommand && !error && (
          <div className={styles.commandResult}>
            <span className={styles.resultIcon}>
              {isRunning ? (
                <IconClock size={15} />
              ) : (
                <IconCheck size={15} />
              )}
            </span>

            <div>
              <strong>
                {isRunning
                  ? "AI is processing your request"
                  : result?.title ?? "AI workflow completed"}
              </strong>

              <p>
                {isRunning
                  ? lastCommand
                  : result?.description ?? lastCommand}
              </p>
            </div>
          </div>
        )}
      </section>

      <section className={styles.quickActions}>
        <div className={styles.sectionHeader}>
          <div>
            <h2>Quick actions</h2>
            <p>
              Start common AI-powered broadcast workflows.
            </p>
          </div>
        </div>

        <div className={styles.actionGrid}>
          <button
            type="button"
            className={styles.actionCard}
            onClick={() =>
              selectQuickCommand(quickCommands.optimize)
            }
            disabled={isRunning}
          >
            <span className={styles.actionIcon}>
              <IconBroadcast size={19} />
            </span>

            <span className={styles.actionContent}>
              <strong>Optimize broadcast</strong>
              <span>
                Improve streaming quality and configuration.
              </span>
            </span>

            <IconArrowUpRight
              className={styles.actionArrow}
              size={16}
            />
          </button>

          <button
            type="button"
            className={styles.actionCard}
            onClick={() =>
              selectQuickCommand(quickCommands.audience)
            }
            disabled={isRunning}
          >
            <span className={styles.actionIcon}>
              <IconBrain size={19} />
            </span>

            <span className={styles.actionContent}>
              <strong>Analyze audience</strong>
              <span>
                Generate actionable audience insights.
              </span>
            </span>

            <IconArrowUpRight
              className={styles.actionArrow}
              size={16}
            />
          </button>

          <button
            type="button"
            className={styles.actionCard}
            onClick={() =>
              selectQuickCommand(quickCommands.moderation)
            }
            disabled={isRunning}
          >
            <span className={styles.actionIcon}>
              <IconWand size={19} />
            </span>

            <span className={styles.actionContent}>
              <strong>Automate moderation</strong>
              <span>
                Configure AI-powered moderation workflows.
              </span>
            </span>

            <IconArrowUpRight
              className={styles.actionArrow}
              size={16}
            />
          </button>
        </div>
      </section>

      <section className={styles.workflowCard}>
        <div className={styles.sectionHeader}>
          <div>
            <h2>Recent AI activity</h2>
            <p>
              {showAllActivity
                ? "All AI actions performed by your workspace."
                : "Latest actions performed by your AI workspace."}
            </p>
          </div>

          <button
            type="button"
            className={styles.viewAllButton}
            onClick={() =>
              setShowAllActivity((current) => !current)
            }
          >
            {showAllActivity ? "Show recent" : "View all"}
          </button>
        </div>

        <div className={styles.workflowList}>
          {visibleWorkflows.map((workflow) => (
            <article
              key={workflow.id}
              className={styles.workflowItem}
            >
              <div className={styles.workflowIcon}>
                <IconSparkles size={17} />
              </div>

              <div className={styles.workflowContent}>
                <strong>{workflow.title}</strong>

                <p>{workflow.description}</p>
              </div>

              <div className={styles.workflowMeta}>
                <span
                  className={`${styles.workflowStatus} ${
                    workflow.status === "Running"
                      ? styles.running
                      : styles.completed
                  }`}
                >
                  <span
                    className={styles.workflowStatusDot}
                  />
                  {workflow.status}
                </span>

                <span className={styles.workflowTime}>
                  {workflow.time}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}