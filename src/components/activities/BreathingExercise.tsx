import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, Heart } from 'lucide-react';

const BREATHING_PATTERNS = [
  { name: '4-7-8 Relaxing', inhale: 4, hold: 7, exhale: 8 },
  { name: '4-4-4 Square', inhale: 4, hold: 4, exhale: 4 },
  { name: '6-2-6 Energizing', inhale: 6, hold: 2, exhale: 6 }
];

export default function BreathingExercise() {
  const [isActive, setIsActive] = useState(false);
  const [currentPattern, setCurrentPattern] = useState(BREATHING_PATTERNS[0]);
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [timeLeft, setTimeLeft] = useState(currentPattern.inhale);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      // Move to next phase
      if (phase === 'inhale') {
        setPhase('hold');
        setTimeLeft(currentPattern.hold);
      } else if (phase === 'hold') {
        setPhase('exhale');
        setTimeLeft(currentPattern.exhale);
      } else {
        setPhase('inhale');
        setTimeLeft(currentPattern.inhale);
        setCycle(cycle + 1);
      }
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft, phase, currentPattern, cycle]);

  const toggleExercise = () => {
    setIsActive(!isActive);
  };

  const resetExercise = () => {
    setIsActive(false);
    setPhase('inhale');
    setTimeLeft(currentPattern.inhale);
    setCycle(0);
  };

  const getPhaseColor = () => {
    switch (phase) {
      case 'inhale': return 'from-green-400 to-emerald-500';
      case 'hold': return 'from-yellow-400 to-orange-500';
      case 'exhale': return 'from-blue-400 to-cyan-500';
      default: return 'from-gray-400 to-gray-500';
    }
  };

  const getPhaseInstruction = () => {
    switch (phase) {
      case 'inhale': return 'Breathe In';
      case 'hold': return 'Hold';
      case 'exhale': return 'Breathe Out';
      default: return 'Ready';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Heart className="h-6 w-6 text-blue-400" />
          <h2 className="text-xl font-bold text-white">Calm Breathing</h2>
        </div>
        <div className="text-white/70 text-sm">
          Cycles: {cycle}
        </div>
      </div>

      {/* Pattern Selector */}
      <div className="mb-6">
        <p className="text-white/70 text-sm mb-3">Choose a breathing pattern:</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          {BREATHING_PATTERNS.map((pattern) => (
            <button
              key={pattern.name}
              onClick={() => {
                setCurrentPattern(pattern);
                resetExercise();
              }}
              className={`p-3 rounded-lg text-sm transition-all ${
                currentPattern.name === pattern.name
                  ? 'bg-blue-500/30 text-white border border-blue-400/50'
                  : 'bg-white/10 text-white/80 hover:bg-white/20'
              }`}
            >
              <div className="font-medium">{pattern.name}</div>
              <div className="text-xs opacity-70">
                {pattern.inhale}-{pattern.hold}-{pattern.exhale}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Breathing Circle */}
      <div className="text-center mb-6">
        <motion.div
          className={`w-48 h-48 mx-auto rounded-full bg-gradient-to-br ${getPhaseColor()} flex items-center justify-center shadow-2xl`}
          animate={{
            scale: phase === 'inhale' ? 1.2 : phase === 'exhale' ? 0.8 : 1,
          }}
          transition={{
            duration: 1,
            ease: "easeInOut"
          }}
        >
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-2">{timeLeft}</div>
            <div className="text-white/90 font-medium">{getPhaseInstruction()}</div>
          </div>
        </motion.div>
      </div>

      {/* Instructions */}
      <div className="text-center mb-6">
        <p className="text-white/80 text-lg font-medium mb-2">
          {getPhaseInstruction()} for {timeLeft} seconds
        </p>
        <p className="text-white/60 text-sm">
          Follow the circle and breathe at your own comfortable pace
        </p>
      </div>

      {/* Controls */}
      <div className="flex justify-center gap-4">
        <button
          onClick={toggleExercise}
          className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 ${
            isActive
              ? 'bg-red-500/20 hover:bg-red-500/30 text-red-300'
              : 'bg-green-500/20 hover:bg-green-500/30 text-green-300'
          }`}
        >
          {isActive ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {isActive ? 'Pause' : 'Start'}
        </button>
        <button
          onClick={resetExercise}
          className="px-6 py-3 bg-gray-500/20 hover:bg-gray-500/30 text-gray-300 rounded-lg font-medium transition-all flex items-center gap-2"
        >
          <RotateCcw className="h-4 w-4" />
          Reset
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 p-4 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-lg border border-white/10"
      >
        <p className="text-white/80 text-sm text-center">
          🧘‍♀️ Take a moment to center yourself. Deep breathing can help reduce stress and improve focus.
        </p>
      </motion.div>
    </motion.div>
  );
}