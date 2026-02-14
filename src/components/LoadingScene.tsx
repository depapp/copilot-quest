import React from "react";
import { Box, Text } from "ink";

const SPINNERS = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
const MESSAGES = [
  "The story unfolds...",
  "Copilot weaves your fate...",
  "New worlds are forming...",
  "The Game Master ponders...",
  "Reality shifts around you...",
  "Adventures await...",
  "Destiny is being written...",
];

export function LoadingScene({ isOpening }: { isOpening?: boolean }) {
  const [frame, setFrame] = React.useState(0);
  const [msgIdx, setMsgIdx] = React.useState(
    Math.floor(Math.random() * MESSAGES.length)
  );

  React.useEffect(() => {
    const timer = setInterval(() => {
      setFrame((f) => (f + 1) % SPINNERS.length);
    }, 80);
    return () => clearInterval(timer);
  }, []);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setMsgIdx(Math.floor(Math.random() * MESSAGES.length));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Box flexDirection="column" alignItems="center" paddingY={3}>
      <Text color="cyan" bold>
        {SPINNERS[frame]} {isOpening ? "Generating your adventure..." : MESSAGES[msgIdx]}
      </Text>
      <Text> </Text>
      <Text color="gray" dimColor>
        Copilot CLI is crafting your {isOpening ? "world" : "next scene"}...
      </Text>
    </Box>
  );
}
