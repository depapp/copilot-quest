import type { Scene } from "../types/game.js";

const DEFAULT_SCENE: Scene = {
  narrative:
    "The world shimmers around you, reality briefly flickering as the story continues...",
  location: "Unknown",
  choices: [
    { emoji: "👀", text: "Look around" },
    { emoji: "🚶", text: "Move forward" },
    { emoji: "💬", text: "Call out" },
  ],
  hpChange: 0,
  inventoryAdd: [],
  inventoryRemove: [],
  gameOver: false,
  victory: false,
  storySummary: "",
};

export function parseScene(raw: string): Scene {
  try {
    // Try to extract JSON from the response (handle markdown code fences)
    let jsonStr = raw;

    // Remove markdown code fences if present
    const jsonMatch = raw.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (jsonMatch) {
      jsonStr = jsonMatch[1]!.trim();
    } else {
      // Try to find JSON object directly
      const braceMatch = raw.match(/\{[\s\S]*\}/);
      if (braceMatch) {
        jsonStr = braceMatch[0];
      }
    }

    const parsed = JSON.parse(jsonStr);

    return {
      narrative: parsed.narrative || DEFAULT_SCENE.narrative,
      location: parsed.location || DEFAULT_SCENE.location,
      choices: Array.isArray(parsed.choices) && parsed.choices.length > 0
        ? parsed.choices.map((c: Record<string, string>) => ({
            emoji: c.emoji || "➡️",
            text: c.text || "Continue",
          }))
        : DEFAULT_SCENE.choices,
      hpChange: typeof parsed.hpChange === "number" ? parsed.hpChange : 0,
      inventoryAdd: Array.isArray(parsed.inventoryAdd) ? parsed.inventoryAdd : [],
      inventoryRemove: Array.isArray(parsed.inventoryRemove) ? parsed.inventoryRemove : [],
      ascii: parsed.ascii || undefined,
      gameOver: Boolean(parsed.gameOver),
      victory: Boolean(parsed.victory),
      storySummary: parsed.storySummary || "",
    };
  } catch {
    // If parsing fails, use the raw text as narrative
    return {
      ...DEFAULT_SCENE,
      narrative: raw.slice(0, 500) || DEFAULT_SCENE.narrative,
    };
  }
}
