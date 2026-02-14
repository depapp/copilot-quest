import React from "react";
import { Box, Text } from "ink";
import type { GameState } from "../types/game.js";

export function StatsBar({ state }: { state: GameState }) {
  const hpColor =
    state.hp > 60 ? "green" : state.hp > 30 ? "yellow" : "red";
  const hpBar = renderHpBar(state.hp, state.maxHp);

  return (
    <Box borderStyle="single" borderColor="gray" paddingX={1} gap={2}>
      <Text>
        <Text color={hpColor} bold>
          ❤️ {state.hp}/{state.maxHp}
        </Text>
        <Text color={hpColor}> {hpBar}</Text>
      </Text>
      <Text color="blue">📍 {state.location}</Text>
      <Text color="yellow">
        🎒 {state.inventory.length > 0 ? state.inventory.join(", ") : "empty"}
      </Text>
      <Text color="gray">⏳ Turn {state.turnCount}</Text>
    </Box>
  );
}

function renderHpBar(hp: number, max: number): string {
  const width = 15;
  const filled = Math.round((hp / max) * width);
  const empty = width - filled;
  return "█".repeat(filled) + "░".repeat(empty);
}
