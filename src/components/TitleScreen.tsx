import React from "react";
import { Box, Text } from "ink";
import figlet from "figlet";

export function TitleScreen({ onStart }: { onStart: () => void }) {
  const [title, setTitle] = React.useState<string | null>(null);

  React.useEffect(() => {
    figlet.text("COPILOT", { font: "ANSI Shadow" }, (_, result) => {
      setTitle(result || "COPILOT QUEST");
    });
  }, []);

  React.useEffect(() => {
    const handler = (data: Buffer) => {
      if (data.toString().includes("\r") || data.toString().includes("\n")) {
        onStart();
      }
    };
    process.stdin.on("data", handler);
    return () => { process.stdin.off("data", handler); };
  }, [onStart]);

  if (title === null) return null;

  return (
    <Box flexDirection="column" alignItems="center" paddingY={1}>
      <Box
        borderStyle="double"
        borderColor="cyan"
        paddingX={2}
        paddingY={1}
        flexDirection="column"
        alignItems="center"
      >
        <Text color="cyan">{title}</Text>
        <Text color="magenta" bold>
          {"           Q U E S T"}
        </Text>
        <Text> </Text>
        <Text color="yellow">⚔️  An AI-Powered Text Adventure  ⚔️</Text>
        <Text color="gray">Where GitHub Copilot is Your Game Master</Text>
        <Text> </Text>
        <Text color="green" bold>
          {"         [ Press Enter to Begin ]"}
        </Text>
      </Box>
      <Text> </Text>
      <Text color="gray" dimColor>
        Every playthrough is unique — powered by GitHub Copilot CLI
      </Text>
    </Box>
  );
}
