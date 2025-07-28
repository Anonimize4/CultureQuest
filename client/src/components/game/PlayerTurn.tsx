import { Card, CardContent } from "@/components/ui/card";
import { useGameStore } from "@/lib/stores/useGameStore";

export default function PlayerTurn() {
  const { currentPlayer, currentPlayerIndex, players } = useGameStore();

  if (!currentPlayer) return null;

  return (
    <Card className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-md border-yellow-500/30">
      <CardContent className="p-4">
        <div className="flex items-center justify-center gap-4">
          <div className="text-2xl">🎯</div>
          <div className="text-center">
            <div className="text-lg font-bold text-yellow-400">
              {currentPlayer.name}'s Turn
            </div>
            <div className="text-sm text-blue-200">
              Choose your category and answer wisely!
            </div>
          </div>
          <div className="text-2xl">⭐</div>
        </div>
        
        {/* Turn Progress */}
        <div className="flex justify-center mt-3">
          {players.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full mx-1 ${
                index === currentPlayerIndex
                  ? "bg-yellow-400"
                  : index < currentPlayerIndex
                  ? "bg-green-400"
                  : "bg-white/30"
              }`}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
