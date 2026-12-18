/** Stage 1 has no inference client and no provider credentials. */
export const inferenceStatus = {
  connected: false as const,
  label: "Inference offline",
  reason:
    "Video and image models connect in Stage 4 through the server. This build never calls a model and never stores API keys in the browser.",
};
