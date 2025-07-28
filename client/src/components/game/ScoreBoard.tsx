import { Card, CardContent } from "@/components/ui/card";
import { useGameStore } from "@/lib/stores/useGameStore";

export default function ScoreBoard() {
  const { players, currentPlayerIndex } = useGameStore();

  const getPositionEmoji = (index: number) => {
    const emojis = ["🥇", "🥈", "🥉", "🏅"];
    return emojis[index] || "🏅";
  };

  // Sort players by score for display
  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);

  return (
    <Card className="bg-white/10 backdrop-blur-md border-white/20">
      <CardContent className="p-4">
        <h2 className="text-xl font-bold text-yellow-400 mb-4 text-center">
          Scoreboard
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {sortedPlayers.map((player, sortIndex) => {
            const originalIndex = players.findIndex(p => p.id === player.id);
            const isCurrentPlayer = originalIndex === currentPlayerIndex;
            
            return (
              <div
                key={player.id}
                className={`p-4 rounded-lg text-center transition-all ${
                  isCurrentPlayer
                    ? "bg-yellow-500/20 border-2 border-yellow-500 scale-105"
                    : "bg-black/20 border border-white/20"
                }`}
              >
                <div className="text-2xl mb-2">{getPositionEmoji(sortIndex)}</div>
                <div className="font-semibold text-white text-sm mb-1">
                  {player.name}
                </div>
                <div className="text-2xl font-bold text-yellow-400 mb-1">
                  {player.score}
                </div>
                <div className="text-xs text-blue-200">
                  {player.totalAnswers > 0 
                    ? `${Math.round((player.correctAnswers / player.totalAnswers) * 100)}% accuracy`
                    : "No answers yet"
                  }
                </div>
                {player.score >= 100 && (
                  <div className="text-xs text-green-400 font-bold mt-1">
                    🏆 WINNER!
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Progress to Win */}
        <div className="mt-4 text-center">
          <div className="text-sm text-blue-200">
            First to <span className="text-yellow-400 font-bold">100 points</span> wins!
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
