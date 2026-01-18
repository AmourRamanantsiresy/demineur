import { BoardType, sqliteUtilities } from "@/utilities/sqlite-utilities";
import { useState } from "react";

export const useDb = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [loadedGameState, setLoadedGameState] = useState<BoardType | null>(
    null,
  );

  const saveGameState = (gameState: BoardType) => {
    setIsLoading(true);
    sqliteUtilities
      .saveGameState(gameState)
      .catch(console.log)
      .finally(() => setIsLoading(false));
  };

  const loadGameState = () => {
    setIsLoading(true);
    sqliteUtilities
      .loadGameState()
      .then((gs) => setLoadedGameState(gs))
      .catch(console.log)
      .finally(() => setIsLoading(false))
      .catch(console.log);
  };

  return {
    isLoading,
    loadedGameState,
    loadGameState,
    saveGameState,
  };
};
