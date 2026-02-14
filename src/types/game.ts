export interface GameState {
  playerName: string;
  genre: string;
  location: string;
  hp: number;
  maxHp: number;
  inventory: string[];
  storySummary: string;
  turnCount: number;
  flags: Record<string, boolean>;
  gameOver: boolean;
  victory: boolean;
}

export interface Choice {
  emoji: string;
  text: string;
}

export interface Scene {
  narrative: string;
  location: string;
  choices: Choice[];
  hpChange: number;
  inventoryAdd: string[];
  inventoryRemove: string[];
  ascii?: string;
  gameOver: boolean;
  victory: boolean;
  storySummary: string;
}

export type GamePhase = "title" | "name" | "loading" | "playing" | "gameover";
