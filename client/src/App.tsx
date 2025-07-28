import { useState } from "react";
import GameSetup from "./components/game/GameSetup";
import GameBoard from "./components/game/GameBoard";
import GameResults from "./components/game/GameResults";
import { useGameStore } from "./lib/stores/useGameStore";
import { useAudio } from "./lib/stores/useAudio";
import "./index.css";

function App() {
  const { gamePhase } = useGameStore();
  const { toggleMute, isMuted } = useAudio();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white">
      {/* Audio Control */}
      <button
        onClick={toggleMute}
        className="fixed top-4 right-4 z-50 p-2 bg-black/20 rounded-full hover:bg-black/40 transition-colors"
        aria-label={isMuted ? "Unmute" : "Mute"}
      >
        {isMuted ? "🔇" : "🔊"}
      </button>

      {/* Game Title */}
      <div className="text-center py-6">
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
          Cultural Quest
        </h1>
        <p className="text-lg md:text-xl text-blue-200 mt-2">
          Journey Through History & Cultures
        </p>
      </div>

      {/* Game Content */}
      <div className="container mx-auto px-4 pb-8">
        {gamePhase === "setup" && <GameSetup />}
        {gamePhase === "playing" && <GameBoard />}
        {gamePhase === "finished" && <GameResults />}
      </div>
    </div>
  );
}

export default App;
