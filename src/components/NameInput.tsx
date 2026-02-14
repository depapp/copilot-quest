import React, { useState } from "react";
import { Box, Text, useInput } from "ink";

export function NameInput({
  onSubmit,
}: {
  onSubmit: (name: string) => void;
}) {
  const [name, setName] = useState("");

  useInput((input, key) => {
    if (key.return && name.trim().length > 0) {
      onSubmit(name.trim());
    } else if (key.backspace || key.delete) {
      setName((prev) => prev.slice(0, -1));
    } else if (input && !key.ctrl && !key.meta) {
      setName((prev) => prev + input);
    }
  });

  return (
    <Box flexDirection="column" alignItems="center" paddingY={2}>
      <Text color="cyan" bold>
        What shall we call you, adventurer?
      </Text>
      <Text> </Text>
      <Box borderStyle="round" borderColor="yellow" paddingX={2}>
        <Text>
          {">"} <Text color="green">{name}</Text>
          <Text color="gray">▌</Text>
        </Text>
      </Box>
      <Text> </Text>
      <Text color="gray" dimColor>
        Type your name and press Enter
      </Text>
    </Box>
  );
}
