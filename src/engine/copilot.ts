import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { parseScene } from "./parser.js";
import {
  buildOpeningPrompt,
  buildTurnPrompt,
  buildCustomActionPrompt,
} from "./promptBuilder.js";
import type { GameState, Scene } from "../types/game.js";

const execFileAsync = promisify(execFile);

async function runCopilot(prompt: string): Promise<string> {
  try {
    const { stdout } = await execFileAsync(
      "copilot",
      ["-p", prompt, "--allow-all-tools"],
      {
        timeout: 120_000,
        maxBuffer: 1024 * 1024,
        env: { ...process.env },
      }
    );
    return stdout.trim();
  } catch (error: unknown) {
    const err = error as { stdout?: string; stderr?: string; message?: string };
    // If copilot produced output before failing, use it
    if (err.stdout && err.stdout.trim().length > 0) {
      return err.stdout.trim();
    }
    throw new Error(
      `Copilot CLI failed: ${err.stderr || err.message || "Unknown error"}`
    );
  }
}

export async function generateOpeningScene(
  playerName: string
): Promise<Scene> {
  const prompt = buildOpeningPrompt(playerName);
  const raw = await runCopilot(prompt);
  return parseScene(raw);
}

export async function generateNextScene(
  state: GameState,
  choiceText: string
): Promise<Scene> {
  const prompt = buildTurnPrompt(state, choiceText);
  const raw = await runCopilot(prompt);
  return parseScene(raw);
}

export async function generateCustomScene(
  state: GameState,
  freeformAction: string
): Promise<Scene> {
  const prompt = buildCustomActionPrompt(state, freeformAction);
  const raw = await runCopilot(prompt);
  return parseScene(raw);
}
