import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PenTool, Calendar, Heart, Trash2 } from 'lucide-react';
import { collection, addDoc, query, where, orderBy, onSnapshot, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../../config/firebase';
import { useAuth } from '../../contexts/AuthContext';
import { JournalEntry, EmotionType } from '../../types';
import { EmotionDetector } from '../../utils/emotionDetector';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import { useLanguage } from '../../contexts/LanguageContext';

const EMOTION_COLORS: Record<EmotionType, string> = {
  happy: 'border-yellow-400/30 bg-yellow-400/10',
  sad: 'border-blue-400/30 bg-blue-400/10',
  angry: 'border-red-400/30 bg-red-400/10',
  stressed: 'border-orange-400/30 bg-orange-400/10',
  excited: 'border-pink-400/30 bg-pink-400/10',
  neutral: 'border-gray-400/30 bg-gray-400/10'
};

const EMOTION_EMOJIS: Record<EmotionType, string> = {
  happy: '😀',
  sad: '😔',
  angry: '😡',
  stressed: '😣',
  excited: '🤩',
  neutral: '😐'
};

export default function Journal() {
  const { currentUser } = useAuth();
  const { t } = useLanguage();
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [newEntry, setNewEntry] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!currentUser) return;

    const q = query(
      collection(db, 'journal-entries'),
      where('userId', '==', currentUser.uid),
      orderBy('timestamp', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const entriesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        timestamp: doc.data().timestamp.toDate()
      })) as JournalEntry[];
      setEntries(entriesData);
    });

    return unsubscribe;
  }, [currentUser]);

  const handleSubmitEntry = async () => {
    if (!newEntry.trim() || !currentUser) return;

    setIsAnalyzing(true);
    setIsSubmitting(true);

    try {
      // Analyze emotion from the journal entry
      const emotionPrediction = await EmotionDetector.detectFromText(newEntry);
      
      const entry: Omit<JournalEntry, 'id'> = {
        userId: currentUser.uid,
        content: newEntry.trim(),
        emotion: emotionPrediction.emotion,
        timestamp: new Date(),
        suggestions: [] // Could be populated with emotion-based suggestions
      };

      await addDoc(collection(db, 'journal-entries'), entry);
      setNewEntry('');
      toast.success(t('journalSaved'));

      // Show emotion-based feedback
      if (emotionPrediction.emotion === 'sad' || emotionPrediction.emotion === 'stressed' || emotionPrediction.emotion === 'angry') {
        setTimeout(() => {
          toast('💙 Remember: It\'s okay to feel this way. Consider trying some mood-lifting activities.', {
            duration: 4000,
            style: {
              background: '#3B82F6',
              color: 'white'
            }
          });
        }, 1000);
      } else if (emotionPrediction.emotion === 'happy' || emotionPrediction.emotion === 'excited') {
        setTimeout(() => {
          toast('✨ Wonderful! Cherish this positive moment and perhaps share your joy with others.', {
            duration: 4000,
            style: {
              background: '#10B981',
              color: 'white'
            }
          });
        }, 1000);
      }
    } catch (error) {
      toast.error(t('failedSaveEntry'));
      console.error('Error saving entry:', error);
    } finally {
      setIsAnalyzing(false);
      setIsSubmitting(false);
    }
  };

  const deleteEntry = async (entryId: string) => {
    try {
      await deleteDoc(doc(db, 'journal-entries', entryId));
      toast.success(t('entryDeleted'));
    } catch (error) {
      toast.error(t('failedDeleteEntry'));
      console.error('Error deleting entry:', error);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center">
          <PenTool className="h-5 w-5 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">{t('meTimeeJournal')}</h3>
          <p className="text-white/70 text-sm">{t('personalSpace')}</p>
        </div>
      </div>

      {/* New Entry Form */}
      <div className="mb-6">
        <textarea
          value={newEntry}
          onChange={(e) => setNewEntry(e.target.value)}
          placeholder={t('journalPlaceholder')}
          className="w-full p-4 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none min-h-[120px]"
          disabled={isSubmitting}
        />
        <div className="flex items-center justify-between mt-3">
          <div className="text-white/60 text-sm">
            {isAnalyzing && `🧠 ${t('analyzingEmotion')}`}
          </div>
          <button
            onClick={handleSubmitEntry}
            disabled={!newEntry.trim() || isSubmitting}
            className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-lg font-medium hover:from-purple-600 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                {t('saving')}
              </div>
            ) : (
              t('saveEntry')
            )}
          </button>
        </div>
      </div>

      {/* Journal Entries */}
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {entries.length === 0 ? (
          <div className="text-center py-8">
            <Heart className="h-12 w-12 text-white/40 mx-auto mb-3" />
            <p className="text-white/60">{t('noJournalEntries')}</p>
            <p className="text-white/50 text-sm">{t('startWriting')}</p>
          </div>
        ) : (
          entries.map((entry, index) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className={`p-4 rounded-lg border ${
                entry.emotion ? EMOTION_COLORS[entry.emotion] : 'border-white/20 bg-white/5'
              } hover:bg-white/10 transition-colors group`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="h-4 w-4 text-white/60" />
                    <span className="text-white/80 text-sm">
                      {format(entry.timestamp, 'MMM dd, yyyy • h:mm a')}
                    </span>
                    {entry.emotion && (
                      <div className="flex items-center gap-1">
                        <span>{EMOTION_EMOJIS[entry.emotion]}</span>
                        <span className="text-white/70 text-sm capitalize">{t(entry.emotion)}</span>
                      </div>
                    )}
                  </div>
                  <p className="text-white/90 leading-relaxed">{entry.content}</p>
                </div>
                <button
                  onClick={() => deleteEntry(entry.id)}
                  className="opacity-0 group-hover:opacity-100 p-1 text-white/60 hover:text-red-400 transition-all"
                  title={t('deleteEntry')}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-6 p-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-lg border border-white/10"
      >
        <p className="text-white/80 text-sm text-center">
          ✨ {t('journalSafeSpace')}
        </p>
      </motion.div>
    </motion.div>
  );
}