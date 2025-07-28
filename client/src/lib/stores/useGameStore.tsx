import { create } from "zustand";
import { Player, Question, GamePhase } from "@/types/game";
import { getRandomQuestion, calculateScore } from "@/utils/gameLogic";

interface GameState {
  // Game State
  gamePhase: GamePhase;
  players: Player[];
  currentPlayerIndex: number;
  currentPlayer: Player | null;
  
  // Question State
  currentQuestion: Question | null;
  selectedAnswer: string | null;
  showingAnswer: boolean;
  
  // Game Actions
  startGame: (players: Player[]) => void;
  resetGame: () => void;
  answerQuestion: (answer: string | null) => void;
  nextTurn: () => void;
}

export const useGameStore = create<GameState>((set, get) => ({
  // Initial State
  gamePhase: "setup",
  players: [],
  currentPlayerIndex: 0,
  currentPlayer: null,
  currentQuestion: null,
  selectedAnswer: null,
  showingAnswer: false,

  // Actions
  startGame: (players: Player[]) => {
    const firstQuestion = getRandomQuestion(1); // Start with difficulty 1
    set({
      gamePhase: "playing",
      players,
      currentPlayerIndex: 0,
      currentPlayer: players[0],
      currentQuestion: firstQuestion,
      selectedAnswer: null,
      showingAnswer: false,
    });
  },

  resetGame: () => {
    set({
      gamePhase: "setup",
      players: [],
      currentPlayerIndex: 0,
      currentPlayer: null,
      currentQuestion: null,
      selectedAnswer: null,
      showingAnswer: false,
    });
  },

  answerQuestion: (answer: string | null) => {
    const { currentQuestion, currentPlayer, players, currentPlayerIndex } = get();
    
    if (!currentQuestion || !currentPlayer) return;

    const isCorrect = answer === currentQuestion.correctAnswer;
    const points = isCorrect ? calculateScore(currentQuestion.difficulty) : 0;

    // Update current player stats
    const updatedPlayer = {
      ...currentPlayer,
      score: currentPlayer.score + points,
      correctAnswers: currentPlayer.correctAnswers + (isCorrect ? 1 : 0),
      totalAnswers: currentPlayer.totalAnswers + 1,
    };

    // Update players array
    const updatedPlayers = players.map((player, index) =>
      index === currentPlayerIndex ? updatedPlayer : player
    );

    // Check for winner
    const hasWinner = updatedPlayer.score >= 100;

    set({
      players: updatedPlayers,
      currentPlayer: updatedPlayer,
      selectedAnswer: answer,
      showingAnswer: true,
      gamePhase: hasWinner ? "finished" : "playing",
    });
  },

  nextTurn: () => {
    const { players, currentPlayerIndex, gamePhase } = get();
    
    if (gamePhase === "finished") return;

    const nextPlayerIndex = (currentPlayerIndex + 1) % players.length;
    const nextPlayer = players[nextPlayerIndex];
    
    // Calculate difficulty based on current player's performance
    const avgCorrectRate = nextPlayer.totalAnswers > 0 
      ? nextPlayer.correctAnswers / nextPlayer.totalAnswers 
      : 0.5;
    
    const baseDifficulty = Math.floor(nextPlayer.totalAnswers / 3) + 1;
    const difficultyModifier = avgCorrectRate > 0.7 ? 1 : avgCorrectRate < 0.3 ? -1 : 0;
    const difficulty = Math.min(5, Math.max(1, baseDifficulty + difficultyModifier));

    const nextQuestion = getRandomQuestion(difficulty);

    set({
      currentPlayerIndex: nextPlayerIndex,
      currentPlayer: nextPlayer,
      currentQuestion: nextQuestion,
      selectedAnswer: null,
      showingAnswer: false,
    });
  },
}));
