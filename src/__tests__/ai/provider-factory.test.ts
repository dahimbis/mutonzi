import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

describe("Provider Factory", () => {
  const originalEnv = process.env.NEXT_PUBLIC_USE_MOCK_AI;

  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    process.env.NEXT_PUBLIC_USE_MOCK_AI = originalEnv;
  });

  it("returns mock providers when NEXT_PUBLIC_USE_MOCK_AI is true", async () => {
    process.env.NEXT_PUBLIC_USE_MOCK_AI = "true";
    const { getVisionProvider, getStoryProvider, getIllustrationProvider } =
      await import("@/lib/ai/provider-factory");

    const vision = getVisionProvider();
    const story = getStoryProvider();
    const illustration = getIllustrationProvider();

    // Mock providers should work without API key
    expect(vision).toBeDefined();
    expect(story).toBeDefined();
    expect(illustration).toBeDefined();
  });
});
