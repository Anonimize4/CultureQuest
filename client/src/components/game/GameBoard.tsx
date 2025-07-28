import { useGameStore } from "@/lib/stores/useGameStore";
import ScoreBoard from "./ScoreBoard";
import PlayerTurn from "./PlayerTurn";
import QuestionCard from "./QuestionCard";
import { Card, CardContent } from "@/components/ui/card";

export default function GameBoard() {
  const { currentQuestion, showingAnswer, players, currentPlayerIndex } = useGameStore();

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Score Board */}
      <ScoreBoard />

      {/* Current Player Turn Indicator */}
      <PlayerTurn />

      {/* Question Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Question Card */}
        <div className="lg:col-span-2">
          {currentQuestion ? (
            <QuestionCard />
          ) : (
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="p-8 text-center">
                <div className="animate-pulse">
                  <div className="text-xl text-white">Loading next question...</div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Game Stats Sidebar */}
        <div className="space-y-4">
          <Card className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-4">
              <h3 className="font-semibold text-yellow-400 mb-3">Game Progress</h3>
              <div className="space-y-2 text-sm">
                {players.map((player, index) => (
                  <div
                    key={player.id}
                    className={`flex justify-between p-2 rounded ${
                      index === currentPlayerIndex
                        ? "bg-yellow-500/20 border border-yellow-500/50"
                        : "bg-black/20"
                    }`}
                  >
                    <span className="text-white">{player.name}</span>
                    <span className="text-blue-200">
                      {player.correctAnswers}/{player.totalAnswers}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-4">
              <h3 className="font-semibold text-yellow-400 mb-3">Categories</h3>
              <div className="grid grid-cols-1 gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded"></div>
                  <span className="text-white">Ancient Civilizations</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded"></div>
                  <span className="text-white">Medieval Periods</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span className="text-white">Modern History</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-purple-500 rounded"></div>
                  <span className="text-white">Geography</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-orange-500 rounded"></div>
                  <span className="text-white">Traditions</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
