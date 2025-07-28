import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useGameStore } from "@/lib/stores/useGameStore";
import { Player } from "@/types/game";

export default function GameSetup() {
  const [numPlayers, setNumPlayers] = useState(2);
  const [playerNames, setPlayerNames] = useState<string[]>(["", ""]);
  const { startGame } = useGameStore();

  const handleNumPlayersChange = (num: number) => {
    setNumPlayers(num);
    const newNames = Array(num).fill("").map((_, i) => 
      playerNames[i] || `Player ${i + 1}`
    );
    setPlayerNames(newNames);
  };

  const handleNameChange = (index: number, name: string) => {
    const newNames = [...playerNames];
    newNames[index] = name;
    setPlayerNames(newNames);
  };

  const handleStartGame = () => {
    const players: Player[] = playerNames.map((name, index) => ({
      id: index + 1,
      name: name.trim() || `Player ${index + 1}`,
      score: 0,
      correctAnswers: 0,
      totalAnswers: 0
    }));
    
    startGame(players);
  };

  const isValidSetup = playerNames.every(name => name.trim().length > 0);

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-2xl text-center text-white">
            Game Setup
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Number of Players */}
          <div>
            <h3 className="text-lg font-semibold mb-3 text-white">
              Number of Players
            </h3>
            <div className="flex gap-2">
              {[2, 3, 4].map((num) => (
                <Button
                  key={num}
                  variant={numPlayers === num ? "default" : "outline"}
                  onClick={() => handleNumPlayersChange(num)}
                  className={`flex-1 ${
                    numPlayers === num
                      ? "bg-yellow-500 hover:bg-yellow-600 text-black"
                      : "bg-white/10 hover:bg-white/20 text-white border-white/30"
                  }`}
                >
                  {num} Players
                </Button>
              ))}
            </div>
          </div>

          {/* Player Names */}
          <div>
            <h3 className="text-lg font-semibold mb-3 text-white">
              Player Names
            </h3>
            <div className="space-y-3">
              {playerNames.map((name, index) => (
                <div key={index} className="flex items-center gap-3">
                  <span className="text-yellow-400 font-semibold w-16">
                    P{index + 1}:
                  </span>
                  <Input
                    value={name}
                    onChange={(e) => handleNameChange(index, e.target.value)}
                    placeholder={`Player ${index + 1}`}
                    className="bg-white/10 border-white/30 text-white placeholder:text-white/50"
                    maxLength={20}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Game Rules */}
          <div className="bg-black/20 p-4 rounded-lg">
            <h3 className="text-lg font-semibold mb-2 text-yellow-400">
              How to Play
            </h3>
            <ul className="text-sm text-blue-200 space-y-1">
              <li>• Players take turns answering cultural questions</li>
              <li>• Choose from 5 categories: Ancient, Medieval, Modern, Geography, Traditions</li>
              <li>• Correct answers earn points and increase difficulty</li>
              <li>• First to 100 points wins!</li>
              <li>• Questions include multiple choice, true/false, and image identification</li>
            </ul>
          </div>

          {/* Start Button */}
          <Button
            onClick={handleStartGame}
            disabled={!isValidSetup}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 text-lg"
          >
            Start Cultural Quest!
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
