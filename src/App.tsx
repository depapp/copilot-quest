import React, { useState, useCallback } from "react";
import { Box, Text } from "ink";
import { TitleScreen } from "./components/TitleScreen.js";
import { NameInput } from "./components/NameInput.js";
import { LoadingScene } from "./components/LoadingScene.js";
import { NarrativePanel } from "./components/NarrativePanel.js";
import { ChoiceMenu } from "./components/ChoiceMenu.js";
import { StatsBar } from "./components/StatsBar.js";
import { GameOver } from "./components/GameOver.js";
import { createInitialState, applyScene } from "./engine/gameState.js";
import {
  generateOpeningScene,
  generateNextScene,
  generateCustomScene,
} from "./engine/copilot.js";
import type { GameState, GamePhase, Scene, Choice } from "./types/game.js";

export function App() {
  const [phase, setPhase] = useState<GamePhase>("title");
  const [gameState, setGameState] = useState<GameState>(createInitialState(""));
  const [currentScene, setCurrentScene] = useState<Scene | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleStart = useCallback(() => {
    setPhase("name");
  }, []);

  const handleNameSubmit = useCallback(async (name: string) => {
    const state = createInitialState(name);
    setGameState(state);
    setPhase("loading");
    setError(null);

    try {
      const scene = await generateOpeningScene(name);
      const newState = applyScene({ ...state, genre: "adventure" }, scene);
      setGameState(newState);
      setCurrentScene(scene);
      setPhase("playing");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to connect to Copilot CLI"
      );
      setPhase("name");
    }
  }, []);

  const handleChoice = useCallback(
    async (choice: Choice) => {
      setPhase("loading");
      setError(null);

      try {
        const scene = await generateNextScene(gameState, choice.text);
        const newState = applyScene(gameState, scene);
        setGameState(newState);
        setCurrentScene(scene);
        setPhase(newState.gameOver ? "gameover" : "playing");
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Copilot CLI encountered an error"
        );
        setPhase("playing");
      }
    },
    [gameState]
  );

  const handleCustomAction = useCallback(
    async (action: string) => {
      setPhase("loading");
      setError(null);

      try {
        const scene = await generateCustomScene(gameState, action);
        const newState = applyScene(gameState, scene);
        setGameState(newState);
        setCurrentScene(scene);
        setPhase(newState.gameOver ? "gameover" : "playing");
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Copilot CLI encountered an error"
        );
        setPhase("playing");
      }
    },
    [gameState]
  );

  const handleRestart = useCallback(() => {
    setGameState(createInitialState(""));
    setCurrentScene(null);
    setError(null);
    setPhase("title");
  }, []);

  const handleQuit = useCallback(() => {
    process.exit(0);
  }, []);

  return (
    <Box flexDirection="column">
      {error && (
        <Box borderStyle="round" borderColor="red" paddingX={2} marginBottom={1}>
          <Text color="red">⚠️ {error}</Text>
        </Box>
      )}

      {phase === "title" && <TitleScreen onStart={handleStart} />}

      {phase === "name" && <NameInput onSubmit={handleNameSubmit} />}

      {phase === "loading" && (
        <LoadingScene isOpening={gameState.turnCount === 0} />
      )}

      {phase === "playing" && currentScene && (
        <Box flexDirection="column">
          <StatsBar state={gameState} />
          <NarrativePanel
            narrative={currentScene.narrative}
            ascii={currentScene.ascii}
            location={gameState.location}
          />
          <ChoiceMenu
            choices={currentScene.choices}
            onSelect={handleChoice}
            onCustomAction={handleCustomAction}
          />
        </Box>
      )}

      {phase === "gameover" && (
        <GameOver
          state={gameState}
          onRestart={handleRestart}
          onQuit={handleQuit}
        />
      )}
    </Box>
  );
}
