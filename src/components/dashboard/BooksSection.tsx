import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, ExternalLink } from 'lucide-react';
import { FusedEmotion, EmotionType } from '../../types';
import { BOOK_RECOMMENDATIONS } from '../../utils/suggestions';
import { useLanguage } from '../../contexts/LanguageContext';

interface BooksSectionProps {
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

export default function BooksSection({ emotion }: BooksSectionProps) {
  const books = emotion ? BOOK_RECOMMENDATIONS[emotion.emotion] || [] : [];
  const defaultBooks = BOOK_RECOMMENDATIONS.neutral;
  const { t } = useLanguage();

  const displayBooks = books.length > 0 ? books : defaultBooks;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className={`w-10 h-10 rounded-lg ${
          emotion 
            ? `bg-gradient-to-r ${EMOTION_COLORS[emotion.emotion]}` 
            : 'bg-gradient-to-r from-blue-500 to-purple-600'
        } flex items-center justify-center`}>
          <BookOpen className="h-5 w-5 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">{t('recommendedBooks')}</h3>
          <p className="text-white/70 text-sm">
            {emotion 
              ? t('perfectReads', { emotion: t(emotion.emotion) })
              : t('greatBooksExplore')
            }
          </p>
        </div>
      </div>

      <div className="grid gap-4">
        {displayBooks.map((book, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * index }}
            className="flex gap-4 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-all cursor-pointer group"
          >
            <div className="flex-shrink-0">
              <div className="w-16 h-20 bg-gradient-to-br from-white/20 to-white/10 rounded-lg flex items-center justify-center border border-white/20">
                <BookOpen className="h-6 w-6 text-white/60" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <h4 className="font-semibold text-white group-hover:text-blue-300 transition-colors">
                  {book.title}
                </h4>
                <ExternalLink className="h-4 w-4 text-white/60 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
              </div>
              <p className="text-white/80 text-sm mb-2">by {book.author}</p>
              <p className="text-white/70 text-sm leading-relaxed">{book.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-6 p-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg border border-white/10"
      >
        <p className="text-white/80 text-sm text-center">
          📚 {t('readingPowerful')}
        </p>
      </motion.div>
    </motion.div>
  );
}