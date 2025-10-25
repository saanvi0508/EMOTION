import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface PageQuoteProps {
  quote: string;
}

export default function PageQuote({ quote }: PageQuoteProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-r from-yellow-400/20 via-pink-400/20 to-purple-400/20 backdrop-blur-sm rounded-2xl p-4 mb-6 border border-white/20"
    >
      <div className="flex items-center gap-3">
        <Sparkles className="h-5 w-5 text-yellow-300 animate-pulse" />
        <p className="text-white/90 font-medium text-center flex-1">
          {quote}
        </p>
        <Sparkles className="h-5 w-5 text-pink-300 animate-pulse" />
      </div>
    </motion.div>
  );
}