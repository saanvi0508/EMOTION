import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, RotateCcw, Star } from 'lucide-react';

const EMOTIONS = [
  { name: 'Happy', color: '#FFD700', emoji: '😀' },
  { name: 'Sad', color: '#4A90E2', emoji: '😔' },
  { name: 'Angry', color: '#E74C3C', emoji: '😡' },
  { name: 'Excited', color: '#FF69B4', emoji: '🤩' },
  { name: 'Calm', color: '#2ECC71', emoji: '😌' },
  { name: 'Surprised', color: '#F39C12', emoji: '😲' }
];

export default function MoodGame() {
  const [currentEmotion, setCurrentEmotion] = useState(EMOTIONS[0]);
  const [options, setOptions] = useState<typeof EMOTIONS>([]);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    generateNewRound();
  }, []);

  const generateNewRound = () => {
    const randomEmotion = EMOTIONS[Math.floor(Math.random() * EMOTIONS.length)];
    setCurrentEmotion(randomEmotion);
    
    // Create options with correct answer and 2 random wrong answers
    const wrongOptions = EMOTIONS.filter(e => e.name !== randomEmotion.name)
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);
    
    const allOptions = [randomEmotion, ...wrongOptions]
      .sort(() => Math.random() - 0.5);
    
    setOptions(allOptions);
    setFeedback('');
  };

  const handleAnswer = (selectedEmotion: typeof EMOTIONS[0]) => {
    if (selectedEmotion.name === currentEmotion.name) {
      setScore(score + 1);
      setFeedback('🎉 Correct! Great job!');
      setTimeout(() => {
        if (score + 1 >= 10) {
          setGameOver(true);
        } else {
          generateNewRound();
        }
      }, 1500);
    } else {
      setFeedback(`❌ Oops! The correct answer was ${currentEmotion.name}`);
      setTimeout(() => {
        setGameOver(true);
      }, 2000);
    }
  };

  const resetGame = () => {
    setScore(0);
    setGameOver(false);
    setFeedback('');
    generateNewRound();
  };

  if (gameOver) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 text-center"
      >
        <Trophy className="h-16 w-16 text-yellow-400 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-white mb-2">Game Over!</h2>
        <p className="text-white/80 text-lg mb-4">
          {score >= 10 ? '🎉 Perfect Score!' : `You scored ${score} out of 10!`}
        </p>
        <div className="flex justify-center gap-2 mb-6">
          {[...Array(Math.min(score, 5))].map((_, i) => (
            <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
          ))}
        </div>
        <button
          onClick={resetGame}
          className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg font-medium hover:from-green-600 hover:to-emerald-700 transition-all"
        >
          <RotateCcw className="h-4 w-4 inline mr-2" />
          Play Again
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
    >
      <div className="text-center mb-6">
        <h2 className="text-xl font-bold text-white mb-2">Mood Matcher Game</h2>
        <p className="text-white/70">Match the color with the correct emotion!</p>
        <div className="text-white/80 mt-2">Score: {score}/10</div>
      </div>

      <div className="text-center mb-8">
        <div className="text-6xl mb-4">{currentEmotion.emoji}</div>
        <div
          className="w-32 h-32 rounded-full mx-auto mb-4 shadow-lg"
          style={{ backgroundColor: currentEmotion.color }}
        ></div>
        <p className="text-white text-lg">What emotion does this color represent?</p>
      </div>

      {feedback && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6"
        >
          <p className="text-lg font-medium text-white">{feedback}</p>
        </motion.div>
      )}

      <div className="grid grid-cols-3 gap-4">
        {options.map((emotion, index) => (
          <motion.button
            key={emotion.name}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 * index }}
            onClick={() => handleAnswer(emotion)}
            disabled={!!feedback}
            className="p-4 bg-white/10 hover:bg-white/20 text-white rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <div className="text-2xl mb-2">{emotion.emoji}</div>
            {emotion.name}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}