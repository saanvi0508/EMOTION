import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/Tabs';
import EmotionDetector from './EmotionDetector';
import EnhancedEmotionDashboard from './EnhancedEmotionDashboard';
import SuggestionsPanel from './SuggestionsPanel';
import BooksSection from './BooksSection';
import Journal from './Journal';
import ChatBot from './ChatBot';
import ActivitiesSection from '../activities/ActivitiesSection';
import PageQuote from '../ui/PageQuote';
import WelcomePopup from '../ui/WelcomePopup';
import { FusedEmotion } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';
import { getRandomQuote } from '../../utils/quotes';

export default function Dashboard() {
  const [currentEmotion, setCurrentEmotion] = useState<FusedEmotion | null>(null);
  const [currentTab, setCurrentTab] = useState('detect');
  const { t } = useLanguage();

  const handleEmotionDetected = (emotion: FusedEmotion) => {
    setCurrentEmotion(emotion);
  };

  const getQuoteForTab = (tab: string) => {
    const tabMap: Record<string, keyof typeof import('../../utils/quotes').PAGE_QUOTES> = {
      detect: 'emotionDetection',
      suggestions: 'suggestions',
      books: 'books',
      journal: 'journal',
      chat: 'chat',
      activities: 'activities'
    };
    return getRandomQuote(tabMap[tab] || 'emotionDetection');
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-teal-500 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-pink-300/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-yellow-300/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/3 left-1/4 w-60 h-60 bg-green-300/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/3 right-1/4 w-60 h-60 bg-orange-300/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '3s' }}></div>
      </div>
      
      <WelcomePopup />
      
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Tabs defaultValue="detect" className="w-full" onValueChange={setCurrentTab}>
            <TabsList className="grid grid-cols-2 lg:grid-cols-7 mb-6 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-md border border-white/20 shadow-xl">
              <TabsTrigger value="detect">🧠 {t('emotionDetection')}</TabsTrigger>
              <TabsTrigger value="enhanced">⚡ Enhanced</TabsTrigger>
              <TabsTrigger value="suggestions">💡 {t('suggestions')}</TabsTrigger>
              <TabsTrigger value="books">📚 {t('books')}</TabsTrigger>
              <TabsTrigger value="journal">✍️ {t('meTimee')}</TabsTrigger>
              <TabsTrigger value="chat">🤖 {t('aiAssistant')}</TabsTrigger>
              <TabsTrigger value="activities">🎮 Activities</TabsTrigger>
            </TabsList>

            <PageQuote quote={getQuoteForTab(currentTab)} />

            <TabsContent value="detect" className="space-y-6">
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <EmotionDetector onEmotionDetected={handleEmotionDetected} />
                </div>
                <div>
                  <SuggestionsPanel emotion={currentEmotion} />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="enhanced">
              <EnhancedEmotionDashboard />
            </TabsContent>

            <TabsContent value="suggestions">
              <SuggestionsPanel emotion={currentEmotion} />
            </TabsContent>

            <TabsContent value="books">
              <BooksSection emotion={currentEmotion} />
            </TabsContent>

            <TabsContent value="journal">
              <Journal />
            </TabsContent>

            <TabsContent value="chat">
              <div className="max-w-4xl mx-auto">
                <ChatBot />
              </div>
            </TabsContent>

            <TabsContent value="activities">
              <ActivitiesSection />
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}