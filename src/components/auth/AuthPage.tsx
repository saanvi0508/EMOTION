import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Heart } from 'lucide-react';
import AuthForm from './AuthForm';
import { useLanguage } from '../../contexts/LanguageContext';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-teal-500 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-4">
            <Brain className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">{t('appName')}</h1>
          <p className="text-white/90 text-lg flex items-center justify-center gap-2">
            {t('tagline')} <Heart className="h-5 w-5 text-pink-300" />
          </p>
          <p className="text-white/70 text-sm mt-2">
            {t('subtitle')}
          </p>
        </motion.div>

        <AuthForm isLogin={isLogin} onToggle={() => setIsLogin(!isLogin)} />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 2 }}
        className="absolute inset-0 overflow-hidden pointer-events-none"
      >
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-purple-300/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-blue-300/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-teal-300/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0.5s' }}></div>
      </motion.div>
    </div>
  );
}