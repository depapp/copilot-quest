import type { GameState, Scene } from "../types/game.js";

export function createInitialState(playerName: string): GameState {
  return {
    playerName,
    genre: "",
    location: "Unknown",
    hp: 100,
    maxHp: 100,
    inventory: [],
    storySummary: "",
    turnCount: 0,
    flags: {},
    gameOver: false,
    victory: false,
  };
}

export function applyScene(state: GameState, scene: Scene): GameState {
  const newHp = Math.max(0, Math.min(state.maxHp, state.hp + scene.hpChange));
  const newInventory = [
    ...state.inventory.filter((i) => !scene.inventoryRemove.includes(i)),
    ...scene.inventoryAdd,
  ];

  return {
    ...state,
    location: scene.location || state.location,
    hp: newHp,
    inventory: newInventory,
    storySummary: scene.storySummary || state.storySummary,
    turnCount: state.turnCount + 1,
    gameOver: scene.gameOver || newHp <= 0,
    victory: scene.victory,
  };
}
