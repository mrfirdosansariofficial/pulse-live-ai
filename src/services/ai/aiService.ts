export type AIWorkflowType =
  | "broadcast-optimization"
  | "audience-analysis"
  | "moderation"
  | "general";

export type AIWorkflowRequest = {
  command: string;
  type?: AIWorkflowType;
};

export type AIWorkflowResponse = {
  title: string;
  description: string;
  type: AIWorkflowType;
  success: boolean;
};

function detectWorkflowType(command: string): AIWorkflowType {
  const normalizedCommand = command.toLowerCase();

  if (
    normalizedCommand.includes("optimize") ||
    normalizedCommand.includes("broadcast")
  ) {
    return "broadcast-optimization";
  }

  if (
    normalizedCommand.includes("audience") ||
    normalizedCommand.includes("engagement")
  ) {
    return "audience-analysis";
  }

  if (
    normalizedCommand.includes("moderation") ||
    normalizedCommand.includes("moderate")
  ) {
    return "moderation";
  }

  return "general";
}

function createLocalResponse(
  request: AIWorkflowRequest,
): AIWorkflowResponse {
  const type = request.type ?? detectWorkflowType(request.command);

  switch (type) {
    case "broadcast-optimization":
      return {
        title: "Broadcast optimization completed",
        description:
          "AI analyzed the broadcast configuration and prepared optimized streaming recommendations.",
        type,
        success: true,
      };

    case "audience-analysis":
      return {
        title: "Audience analysis completed",
        description:
          "AI generated engagement insights and identified the key audience signals to monitor.",
        type,
        success: true,
      };

    case "moderation":
      return {
        title: "Moderation workflow configured",
        description:
          "AI prepared an automated moderation workflow for your live broadcast environment.",
        type,
        success: true,
      };

    default:
      return {
        title: "AI workflow completed",
        description:
          "AI processed your request and prepared the next recommended broadcast actions.",
        type,
        success: true,
      };
  }
}

/**
 * Executes an AI workflow.
 *
 * This currently uses a deterministic local implementation.
 * The function is intentionally isolated so the future backend
 * API can replace the local execution without changing the UI.
 */
export async function executeAIWorkflow(
  request: AIWorkflowRequest,
): Promise<AIWorkflowResponse> {
  const command = request.command.trim();

  if (!command) {
    throw new Error("AI command cannot be empty.");
  }

  /*
   * Temporary local execution boundary.
   *
   * Future production implementation:
   * UI → this service → backend API → AI orchestration layer
   */
  await new Promise<void>((resolve) => {
    window.setTimeout(resolve, 800);
  });

  return createLocalResponse({
    ...request,
    command,
  });
}