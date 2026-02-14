import type { GameState } from "../types/game.js";

const RESPONSE_SCHEMA = `Respond ONLY with valid JSON matching this exact schema (no markdown, no code fences):
{
  "narrative": "2-4 paragraphs of vivid storytelling",
  "location": "Current location name",
  "choices": [
    {"emoji": "⚔️", "text": "Short action description"},
    {"emoji": "🔍", "text": "Short action description"},
    {"emoji": "🚪", "text": "Short action description"}
  ],
  "hpChange": 0,
  "inventoryAdd": [],
  "inventoryRemove": [],
  "ascii": "small ASCII art of the scene (max 6 lines, max 40 chars wide)",
  "gameOver": false,
  "victory": false,
  "storySummary": "1-2 sentence summary of story so far including this scene"
}`;

export function buildOpeningPrompt(playerName: string): string {
  return `You are the Game Master for a text-based adventure game called "Copilot Quest".

RULES:
- Pick a RANDOM genre (fantasy, sci-fi, cyberpunk, horror, steampunk, pirate, western, post-apocalyptic, mythology, etc.)
- Create an immersive opening scene for the player named "${playerName}"
- The narrative should be vivid, atmospheric, and hook the player immediately
- Provide exactly 3-4 choices for the player
- Include a small ASCII art illustration of the opening scene
- Set the initial location name
- Start the player with one interesting item in inventoryAdd
- storySummary should summarize this opening

${RESPONSE_SCHEMA}`;
}

export function buildTurnPrompt(
  state: GameState,
  playerAction: string
): string {
  return `You are the Game Master for "Copilot Quest", a ${state.genre || "randomly-genred"} text adventure.

GAME STATE:
- Player: ${state.playerName}
- Location: ${state.location}
- HP: ${state.hp}/${state.maxHp}
- Inventory: ${state.inventory.length > 0 ? state.inventory.join(", ") : "empty"}
- Turn: ${state.turnCount}
- Story so far: ${state.storySummary}

PLAYER ACTION: "${playerAction}"

RULES:
- Continue the story based on the player's action
- Be creative, dramatic, and immersive
- Actions should have meaningful consequences (HP changes, items gained/lost)
- Provide 3-4 new choices after the scene
- If the player has been playing for ${state.turnCount} turns, start building toward a climax
- After ~15-20 turns, build toward a finale
- If HP reaches 0, set gameOver: true and describe the dramatic ending
- Include small ASCII art for the scene
- Keep the same genre and tone throughout
- Update storySummary to include this new scene (keep it concise, max 3 sentences total)

${RESPONSE_SCHEMA}`;
}

export function buildCustomActionPrompt(
  state: GameState,
  freeformAction: string
): string {
  return buildTurnPrompt(state, freeformAction);
}
