import React from 'react';
import { motion } from 'framer-motion';
import { Brain, LogOut, User, Wifi, WifiOff } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import LanguageSelector from '../ui/LanguageSelector';

export default function Header() {
  const { currentUser, logout, isOnline } = useAuth();
  const { t } = useLanguage();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white/10 backdrop-blur-md border-b border-white/20 sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Brain className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">{t('appName')}</h1>
              <p className="text-xs text-white/70">{t('tagline')}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <LanguageSelector />
            
            {/* Connection Status */}
            <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-white/10">
              {isOnline ? (
                <>
                  <Wifi className="h-4 w-4 text-green-400" />
                  <span className="text-green-400 text-sm">Online</span>
                </>
              ) : (
                <>
                  <WifiOff className="h-4 w-4 text-red-400" />
                  <span className="text-red-400 text-sm">Offline</span>
                </>
              )}
            </div>
            
            <div className="text-right">
              <p className="text-white font-medium">
                {t('welcomeUser')}, {currentUser?.displayName || 'User'}
              </p>
              <p className="text-white/70 text-sm">{t('howIsYourMood')}</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
              <button
                onClick={handleLogout}
                className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                title={t('logout')}
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}