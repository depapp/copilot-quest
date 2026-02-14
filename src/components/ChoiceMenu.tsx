import React, { useState } from "react";
import { Box, Text, useInput } from "ink";
import type { Choice } from "../types/game.js";

export function ChoiceMenu({
  choices,
  onSelect,
  onCustomAction,
}: {
  choices: Choice[];
  onSelect: (choice: Choice) => void;
  onCustomAction: (action: string) => void;
}) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [customMode, setCustomMode] = useState(false);
  const [customText, setCustomText] = useState("");

  const allChoices = [...choices, { emoji: "⌨️", text: "Type your own action..." }];

  useInput((input, key) => {
    if (customMode) {
      if (key.escape) {
        setCustomMode(false);
        setCustomText("");
      } else if (key.return && customText.trim().length > 0) {
        onCustomAction(customText.trim());
        setCustomText("");
        setCustomMode(false);
      } else if (key.backspace || key.delete) {
        setCustomText((prev) => prev.slice(0, -1));
      } else if (input && !key.ctrl && !key.meta) {
        setCustomText((prev) => prev + input);
      }
      return;
    }

    if (key.upArrow) {
      setSelectedIdx((i) => (i - 1 + allChoices.length) % allChoices.length);
    } else if (key.downArrow) {
      setSelectedIdx((i) => (i + 1) % allChoices.length);
    } else if (key.return) {
      if (selectedIdx === choices.length) {
        setCustomMode(true);
      } else {
        onSelect(choices[selectedIdx]!);
      }
    }
  });

  if (customMode) {
    return (
      <Box flexDirection="column" paddingY={1}>
        <Text color="yellow" bold>
          What do you do?
        </Text>
        <Box borderStyle="round" borderColor="green" paddingX={2} marginTop={1}>
          <Text>
            {">"} <Text color="green">{customText}</Text>
            <Text color="gray">▌</Text>
          </Text>
        </Box>
        <Text color="gray" dimColor>
          Press Enter to submit, Esc to cancel
        </Text>
      </Box>
    );
  }

  return (
    <Box flexDirection="column" paddingY={1}>
      <Text color="yellow" bold>
        What do you do?
      </Text>
      <Box flexDirection="column" marginTop={1}>
        {allChoices.map((choice, i) => (
          <Text key={i}>
            <Text color={i === selectedIdx ? "green" : "gray"}>
              {i === selectedIdx ? " › " : "   "}
            </Text>
            <Text color={i === selectedIdx ? "white" : "gray"}>
              {choice.emoji} {choice.text}
            </Text>
          </Text>
        ))}
      </Box>
    </Box>
  );
}
