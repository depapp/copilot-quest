import React from "react";
import { Box, Text, useInput } from "ink";
import type { GameState } from "../types/game.js";

export function GameOver({
  state,
  onRestart,
  onQuit,
}: {
  state: GameState;
  onRestart: () => void;
  onQuit: () => void;
}) {
  const [selected, setSelected] = React.useState(0);

  useInput((_input, key) => {
    if (key.upArrow || key.downArrow) {
      setSelected((s) => (s === 0 ? 1 : 0));
    } else if (key.return) {
      if (selected === 0) onRestart();
      else onQuit();
    }
  });

  return (
    <Box
      flexDirection="column"
      alignItems="center"
      paddingY={2}
    >
      <Box
        borderStyle="double"
        borderColor={state.victory ? "green" : "red"}
        paddingX={4}
        paddingY={1}
        flexDirection="column"
        alignItems="center"
      >
        <Text color={state.victory ? "green" : "red"} bold>
          {state.victory ? "🏆 VICTORY! 🏆" : "💀 GAME OVER 💀"}
        </Text>
        <Text> </Text>
        <Text color="white">
          {state.victory
            ? `Congratulations, ${state.playerName}! You have conquered the quest!`
            : `Alas, ${state.playerName}. Your adventure ends here...`}
        </Text>
        <Text> </Text>
        <Text color="gray">
          Turns survived: {state.turnCount} | Final HP: {state.hp}/{state.maxHp}
        </Text>
        <Text color="gray">
          Items collected: {state.inventory.length > 0 ? state.inventory.join(", ") : "none"}
        </Text>
      </Box>

      <Box flexDirection="column" marginTop={2}>
        {["🔄 Play Again (New Adventure)", "🚪 Quit"].map((label, i) => (
          <Text key={i}>
            <Text color={i === selected ? "green" : "gray"}>
              {i === selected ? " › " : "   "}
            </Text>
            <Text color={i === selected ? "white" : "gray"}>{label}</Text>
          </Text>
        ))}
      </Box>

      <Box marginTop={1}>
        <Text color="gray" dimColor>
          Powered by GitHub Copilot CLI ✨
        </Text>
      </Box>
    </Box>
  );
}
