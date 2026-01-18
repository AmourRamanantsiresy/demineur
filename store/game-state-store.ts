import { BoardType } from "@/utilities/sqlite-utilities";
import { create } from "zustand";

type State = {
  gameState: BoardType | null;
};

type Actions = {
  setGameState: (gameState: BoardType) => void;
  reset: () => void;
};

export const useGameStateStore = create<State & Actions>((set) => ({
  gameState: null,
  setGameState: (gameState) => set({ gameState }),
  reset: () => set({ gameState: null }),
}));
