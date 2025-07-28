import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useGameStore } from "@/lib/stores/useGameStore";
import { useAudio } from "@/lib/stores/useAudio";

export default function QuestionCard() {
  const {
    currentQuestion,
    showingAnswer,
    selectedAnswer,
    answerQuestion,
    nextTurn,
    currentPlayer
  } = useGameStore();
  
  const { playHit, playSuccess } = useAudio();
  const [timeLeft, setTimeLeft] = useState(30);
  const [isTimerActive, setIsTimerActive] = useState(true);

  // Timer logic
  useEffect(() => {
    if (!showingAnswer && isTimerActive && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !showingAnswer) {
      // Time's up - auto-submit with no answer
      handleAnswer(null);
    }
  }, [timeLeft, showingAnswer, isTimerActive]);

  // Reset timer when new question loads
  useEffect(() => {
    if (currentQuestion && !showingAnswer) {
      setTimeLeft(30);
      setIsTimerActive(true);
    }
  }, [currentQuestion, showingAnswer]);

  const handleAnswer = (answer: string | null) => {
    setIsTimerActive(false);
    const isCorrect = answer === currentQuestion?.correctAnswer;
    
    // Play sound feedback
    if (isCorrect) {
      playSuccess();
    } else {
      playHit();
    }
    
    answerQuestion(answer);
  };

  const handleNextTurn = () => {
    nextTurn();
  };

  if (!currentQuestion) {
    return null;
  }

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      "ancient": "bg-red-500",
      "medieval": "bg-blue-500", 
      "modern": "bg-green-500",
      "geography": "bg-purple-500",
      "traditions": "bg-orange-500"
    };
    return colors[category.toLowerCase()] || "bg-gray-500";
  };

  const getCategoryImage = (category: string) => {
    const images: Record<string, string> = {
      "ancient": "/images/ancient-egypt.svg",
      "medieval": "/images/medieval-castle.svg",
      "modern": "/images/modern-city.svg", 
      "geography": "/images/world-map.svg",
      "traditions": "/images/traditions.svg"
    };
    return images[category.toLowerCase()] || "";
  };

  return (
    <Card className="bg-white/10 backdrop-blur-md border-white/20">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${getCategoryColor(currentQuestion.category)}`}>
              {currentQuestion.category}
            </div>
            <div className="text-sm text-blue-200">
              Difficulty: {currentQuestion.difficulty}/5
            </div>
          </div>
          
          {!showingAnswer && (
            <div className={`text-lg font-bold ${timeLeft <= 10 ? 'text-red-400' : 'text-yellow-400'}`}>
              ⏱️ {timeLeft}s
            </div>
          )}
        </div>
        
        <CardTitle className="text-xl text-white">
          {currentQuestion.question}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Question Image (if available) */}
        {currentQuestion.image && (
          <div className="flex justify-center">
            <img
              src={currentQuestion.image}
              alt="Question illustration"
              className="max-w-full h-48 object-contain rounded-lg bg-white/5 p-4"
            />
          </div>
        )}

        {/* Category Illustration */}
        <div className="flex justify-center">
          <img
            src={getCategoryImage(currentQuestion.category)}
            alt={currentQuestion.category}
            className="w-16 h-16 opacity-50"
          />
        </div>

        {/* Answer Options */}
        {!showingAnswer ? (
          <div className="grid gap-3">
            {currentQuestion.type === "multiple-choice" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {currentQuestion.options?.map((option, index) => (
                  <Button
                    key={index}
                    onClick={() => handleAnswer(option)}
                    variant="outline"
                    className="p-4 text-left bg-white/10 hover:bg-white/20 text-white border-white/30 min-h-[60px]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-yellow-500 text-black rounded-full flex items-center justify-center font-bold text-sm">
                        {String.fromCharCode(65 + index)}
                      </div>
                      <span>{option}</span>
                    </div>
                  </Button>
                ))}
              </div>
            )}
            
            {currentQuestion.type === "true-false" && (
              <div className="grid grid-cols-2 gap-4">
                <Button
                  onClick={() => handleAnswer("true")}
                  variant="outline"
                  className="p-6 bg-green-600/20 hover:bg-green-600/40 text-white border-green-500/50"
                >
                  <div className="text-center">
                    <div className="text-2xl mb-2">✓</div>
                    <div>True</div>
                  </div>
                </Button>
                <Button
                  onClick={() => handleAnswer("false")}
                  variant="outline"
                  className="p-6 bg-red-600/20 hover:bg-red-600/40 text-white border-red-500/50"
                >
                  <div className="text-center">
                    <div className="text-2xl mb-2">✗</div>
                    <div>False</div>
                  </div>
                </Button>
              </div>
            )}
          </div>
        ) : (
          /* Answer Feedback */
          <div className="space-y-4">
            <div className={`p-4 rounded-lg text-center ${
              selectedAnswer === currentQuestion.correctAnswer
                ? "bg-green-600/20 border border-green-500/50"
                : "bg-red-600/20 border border-red-500/50"
            }`}>
              <div className="text-lg font-bold text-white mb-2">
                {selectedAnswer === currentQuestion.correctAnswer ? "Correct! 🎉" : "Incorrect! ❌"}
              </div>
              <div className="text-sm text-blue-200">
                {selectedAnswer === null ? "Time's up!" : 
                 selectedAnswer === currentQuestion.correctAnswer ? 
                 `Great job, ${currentPlayer?.name}!` : 
                 `The correct answer was: ${currentQuestion.correctAnswer}`}
              </div>
            </div>

            {/* Explanation */}
            {currentQuestion.explanation && (
              <div className="bg-black/20 p-4 rounded-lg">
                <h4 className="font-semibold text-yellow-400 mb-2">Did you know?</h4>
                <p className="text-sm text-blue-200">{currentQuestion.explanation}</p>
              </div>
            )}

            <Button
              onClick={handleNextTurn}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3"
            >
              Next Turn
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
