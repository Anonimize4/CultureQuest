import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useGameStore } from "@/lib/stores/useGameStore";

export default function GameResults() {
  const { players, resetGame } = useGameStore();

  // Sort players by score
  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);
  const winner = sortedPlayers[0];

  const getPositionEmoji = (index: number) => {
    const emojis = ["🥇", "🥈", "🥉"];
    return emojis[index] || "🏅";
  };

  const getPositionSuffix = (index: number) => {
    const suffixes = ["st", "nd", "rd"];
    return suffixes[index] || "th";
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Winner Celebration */}
      <Card className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-md border-yellow-500/30">
        <CardHeader>
          <CardTitle className="text-center">
            <div className="text-4xl mb-4">🎉</div>
            <div className="text-3xl font-bold text-yellow-400">
              Congratulations!
            </div>
            <div className="text-xl text-white mt-2">
              {winner.name} wins Cultural Quest!
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <div className="text-6xl mb-4">🏆</div>
          <div className="text-2xl font-bold text-yellow-400 mb-2">
            Final Score: {winner.score} points
          </div>
          <div className="text-lg text-blue-200">
            {winner.correctAnswers}/{winner.totalAnswers} questions answered correctly
            ({Math.round((winner.correctAnswers / winner.totalAnswers) * 100)}% accuracy)
          </div>
        </CardContent>
      </Card>

      {/* Final Rankings */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-2xl text-center text-white">
            Final Rankings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {sortedPlayers.map((player, index) => (
              <div
                key={player.id}
                className={`flex items-center justify-between p-4 rounded-lg ${
                  index === 0
                    ? "bg-yellow-500/20 border border-yellow-500/50"
                    : "bg-black/20 border border-white/20"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="text-2xl">{getPositionEmoji(index)}</div>
                  <div>
                    <div className="font-bold text-white">
                      {index + 1}{getPositionSuffix(index)} Place - {player.name}
                    </div>
                    <div className="text-sm text-blue-200">
                      {player.correctAnswers}/{player.totalAnswers} correct 
                      ({player.totalAnswers > 0 ? Math.round((player.correctAnswers / player.totalAnswers) * 100) : 0}% accuracy)
                    </div>
                  </div>
                </div>
                <div className="text-2xl font-bold text-yellow-400">
                  {player.score}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Game Statistics */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-xl text-center text-white">
            Game Statistics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="bg-black/20 p-4 rounded-lg">
              <div className="text-2xl text-blue-400 font-bold">
                {players.reduce((sum, p) => sum + p.totalAnswers, 0)}
              </div>
              <div className="text-sm text-blue-200">Total Questions</div>
            </div>
            <div className="bg-black/20 p-4 rounded-lg">
              <div className="text-2xl text-green-400 font-bold">
                {players.reduce((sum, p) => sum + p.correctAnswers, 0)}
              </div>
              <div className="text-sm text-blue-200">Correct Answers</div>
            </div>
            <div className="bg-black/20 p-4 rounded-lg">
              <div className="text-2xl text-yellow-400 font-bold">
                {Math.round(
                  (players.reduce((sum, p) => sum + p.correctAnswers, 0) /
                   Math.max(players.reduce((sum, p) => sum + p.totalAnswers, 0), 1)) * 100
                )}%
              </div>
              <div className="text-sm text-blue-200">Overall Accuracy</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Play Again Button */}
      <div className="text-center">
        <Button
          onClick={resetGame}
          className="bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-3 text-lg"
        >
          Play Again
        </Button>
      </div>
    </div>
  );
}
