import React from "react";
import { Box, Text } from "ink";

export function NarrativePanel({
  narrative,
  ascii,
  location,
}: {
  narrative: string;
  ascii?: string;
  location: string;
}) {
  const [displayedText, setDisplayedText] = React.useState("");
  const [done, setDone] = React.useState(false);

  React.useEffect(() => {
    setDisplayedText("");
    setDone(false);
    let i = 0;
    const timer = setInterval(() => {
      i += 2;
      if (i >= narrative.length) {
        setDisplayedText(narrative);
        setDone(true);
        clearInterval(timer);
      } else {
        setDisplayedText(narrative.slice(0, i));
      }
    }, 15);
    return () => clearInterval(timer);
  }, [narrative]);

  return (
    <Box flexDirection="column">
      <Box borderStyle="round" borderColor="cyan" paddingX={2} paddingY={1} flexDirection="column">
        <Text color="cyan" bold>
          ── {location} ──
        </Text>
        <Text> </Text>
        {ascii && (
          <Box flexDirection="column" marginBottom={1}>
            <Text color="magenta" dimColor>
              {ascii}
            </Text>
          </Box>
        )}
        <Text color="white" wrap="wrap">
          {displayedText}
          {!done && <Text color="gray">▌</Text>}
        </Text>
      </Box>
    </Box>
  );
}
