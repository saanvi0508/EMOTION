import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Gamepad2, Palette, Music, Brain, Zap, Heart } from 'lucide-react';
import MoodGame from './MoodGame';
import DoodleCanvas from './DoodleCanvas';
import BreathingExercise from './BreathingExercise';
import { useLanguage } from '../../contexts/LanguageContext';

const ACTIVITIES = [
  {
    id: 'mood-game',
    title: 'Mood Matcher',
    description: 'Match emotions with colors in this fun game!',
    icon: Gamepad2,
    color: 'from-green-500 to-emerald-600',
    component: MoodGame
  },
  {
    id: 'doodle',
    title: 'Emotion Doodle',
    description: 'Draw your feelings on a digital canvas!',
    icon: Palette,
    color: 'from-purple-500 to-pink-600',
    component: DoodleCanvas
  },
  {
    id: 'breathing',
    title: 'Calm Breathing',
    description: 'Guided breathing exercise to center yourself',
    icon: Heart,
    color: 'from-blue-500 to-cyan-600',
    component: BreathingExercise
  }
];

export default function ActivitiesSection() {
  const [activeActivity, setActiveActivity] = useState<string | null>(null);
  const { t } = useLanguage();

  const ActiveComponent = ACTIVITIES.find(a => a.id === activeActivity)?.component;

  if (activeActivity && ActiveComponent) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Mind Refreshing Activities</h2>
          <button
            onClick={() => setActiveActivity(null)}
            className="px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-all"
          >
            ← Back to Activities
          </button>
        </div>
        <ActiveComponent />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-orange-500 to-red-600 flex items-center justify-center">
          <Zap className="h-5 w-5 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">Mind Refreshing Activities</h3>
          <p className="text-white/70 text-sm">Fun activities to boost your mood and refresh your mind!</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {ACTIVITIES.map((activity, index) => {
          const IconComponent = activity.icon;
          
          return (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              onClick={() => setActiveActivity(activity.id)}
              className={`p-6 rounded-xl bg-gradient-to-br ${activity.color} cursor-pointer hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl`}
            >
              <div className="text-center">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <IconComponent className="h-6 w-6 text-white" />
                </div>
                <h4 className="text-white font-semibold mb-2">{activity.title}</h4>
                <p className="text-white/90 text-sm">{activity.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-6 p-4 bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-lg border border-white/10"
      >
        <p className="text-white/80 text-sm text-center">
          🎮 Take a break and have some fun! These activities are designed to refresh your mind and boost your mood.
        </p>
      </motion.div>
    </motion.div>
  );
}