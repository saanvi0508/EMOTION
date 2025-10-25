import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Heart, Zap } from 'lucide-react';
import { FusedEmotion, EmotionType } from '../../types';
import { EMOTION_SUGGESTIONS } from '../../utils/suggestions';
import { useLanguage } from '../../contexts/LanguageContext';

interface SuggestionsPanelProps {
  emotion: FusedEmotion | null;
}

const EMOTION_COLORS: Record<EmotionType, string> = {
  happy: 'from-yellow-400 to-orange-500',
  sad: 'from-blue-400 to-indigo-500',
  angry: 'from-red-400 to-red-600',
  stressed: 'from-orange-400 to-red-500',
  excited: 'from-pink-400 to-purple-500',
  neutral: 'from-gray-400 to-gray-600'
};

const SUGGESTION_ICONS = [Lightbulb, Heart, Zap];

export default function SuggestionsPanel({ emotion }: SuggestionsPanelProps) {
  const { t } = useLanguage();

  if (!emotion) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 text-center"
      >
        <div className="flex items-center justify-center w-16 h-16 bg-white/10 rounded-full mx-auto mb-4">
          <Lightbulb className="h-8 w-8 text-white/60" />
        </div>
        <h3 className="text-lg font-semibold text-white mb-2">{t('readyForSuggestions')}</h3>
        <p className="text-white/70">
          {t('analyzeEmotionsFirst')}
        </p>
      </motion.div>
    );
  }

  const suggestions = EMOTION_SUGGESTIONS[emotion.emotion] || [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${EMOTION_COLORS[emotion.emotion]} flex items-center justify-center`}>
          <Lightbulb className="h-5 w-5 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">{t('personalizedSuggestions')}</h3>
          <p className="text-white/70 text-sm">{t('basedOnEmotion', { emotion: t(emotion.emotion) })}</p>
        </div>
      </div>

      <div className="space-y-4">
        {suggestions.map((suggestion, index) => {
          const IconComponent = SUGGESTION_ICONS[index % SUGGESTION_ICONS.length];
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
              className="flex items-start gap-3 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
            >
              <div className="flex-shrink-0 w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                <IconComponent className="h-4 w-4 text-white/80" />
              </div>
              <p className="text-white/90 text-sm leading-relaxed">{suggestion}</p>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-6 p-4 bg-gradient-to-r from-white/5 to-white/10 rounded-lg border border-white/10"
      >
        <p className="text-white/80 text-sm text-center">
          💡 Remember: These suggestions are personalized based on your current emotional state. 
          Take what resonates with you and feel free to adapt them to your needs.
        </p>
      </motion.div>
    </motion.div>
  );
}