import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Send, Bot, User, Sparkles } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';

interface Message {
  id: string;
  content: string;
  isBot: boolean;
  timestamp: Date;
}

const BOT_RESPONSES = [
  {
    keywords: ['sad', 'down', 'depressed', 'low', 'blue'],
    responses: [
      "I understand you're feeling down right now. Remember that it's completely normal to have these feelings, and they will pass. Would you like to talk about what's making you feel this way?",
      "I hear that you're going through a tough time. It's okay to not be okay sometimes. Have you tried any relaxation techniques or reached out to someone you trust?",
      "Thank you for sharing how you're feeling. When we're sad, it can help to practice self-compassion. What usually helps lift your spirits, even just a little?"
    ]
  },
  {
    keywords: ['happy', 'great', 'amazing', 'wonderful', 'excited', 'joy'],
    responses: [
      "That's fantastic! I love hearing about your positive emotions. What's bringing you this joy today?",
      "Your happiness is wonderful to hear! These positive moments are so important - how can you make this feeling last even longer?",
      "I'm so glad you're feeling great! Positive emotions like this can really energize us. What would you like to do to celebrate this mood?"
    ]
  },
  {
    keywords: ['stressed', 'anxious', 'worried', 'overwhelmed', 'panic'],
    responses: [
      "I can sense you're feeling overwhelmed. Stress can be really challenging, but there are ways to manage it. Have you tried any breathing exercises or mindfulness techniques?",
      "It sounds like you're dealing with a lot right now. When we feel stressed, it's important to take things one step at a time. What's the most pressing thing on your mind?",
      "I understand that anxiety can be overwhelming. Remember that you've handled difficult situations before, and you can get through this too. What usually helps you feel calmer?"
    ]
  },
  {
    keywords: ['angry', 'mad', 'furious', 'frustrated', 'irritated'],
    responses: [
      "I can hear that you're feeling angry. These feelings are valid, but let's think about healthy ways to process them. What's causing this frustration?",
      "Anger can be a signal that something important needs attention. Take a deep breath with me - what would help you feel more in control right now?",
      "I understand you're frustrated. Sometimes anger shows us our boundaries or values. Once you've had a moment to breathe, what do you think might help address the root cause?"
    ]
  },
  {
    keywords: ['tired', 'exhausted', 'drained', 'burnout'],
    responses: [
      "It sounds like you're really tired. Burnout and exhaustion are signs that you need to take care of yourself. When did you last have some genuine rest?",
      "I hear that you're feeling drained. Our minds and bodies need time to recharge. What would feel most restorative for you right now?",
      "Being exhausted can make everything feel harder. You deserve rest and care. Is there a way you can give yourself permission to take things slower today?"
    ]
  }
];

const DEFAULT_RESPONSES = [
  "Thank you for sharing that with me. How are you feeling about this situation?",
  "I'm here to listen and support you. What would be most helpful for you right now?",
  "That's an interesting perspective. Can you tell me more about how that makes you feel?",
  "I appreciate you opening up. What do you think would help you move forward?",
  "Your feelings are completely valid. What kind of support would be most meaningful to you right now?"
];

const CONVERSATION_STARTERS = [
  "How has your day been emotionally?",
  "What's one thing you're grateful for today?",
  "Is there anything on your mind that you'd like to talk through?",
  "How are you taking care of your emotional wellbeing lately?",
  "What's been bringing you joy recently?"
];

export default function ChatBot() {
  const { currentUser } = useAuth();
  const { t } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: `Hello ${currentUser?.displayName || 'there'}! I'm here to support you on your emotional journey. ${t('howHasYourDay')}`,
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Find matching response category
    for (const category of BOT_RESPONSES) {
      if (category.keywords.some(keyword => lowerMessage.includes(keyword))) {
        const responses = category.responses;
        return responses[Math.floor(Math.random() * responses.length)];
      }
    }
    
    // Return default response if no keywords match
    return DEFAULT_RESPONSES[Math.floor(Math.random() * DEFAULT_RESPONSES.length)];
  };

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: input.trim(),
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const botResponse = getBotResponse(input.trim());
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: botResponse,
        isBot: true,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000); // Random delay between 1.5-2.5s
  };

  const handleQuickResponse = (response: string) => {
    setInput(response);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 flex flex-col h-[500px]"
    >
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-white/20">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-green-500 to-teal-600 flex items-center justify-center">
          <MessageCircle className="h-5 w-5 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">{t('eqAssistant')}</h3>
          <p className="text-white/70 text-sm">{t('emotionalSupport')}</p>
        </div>
        <div className="ml-auto flex items-center gap-1">
          <div className="w-2 h-2 bg-green-400 rounded-full"></div>
          <span className="text-white/60 text-xs">{t('online')}</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`flex gap-3 ${message.isBot ? '' : 'flex-row-reverse'}`}
            >
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                message.isBot 
                  ? 'bg-gradient-to-r from-green-500 to-teal-600' 
                  : 'bg-gradient-to-r from-blue-500 to-purple-600'
              }`}>
                {message.isBot ? <Bot className="h-4 w-4 text-white" /> : <User className="h-4 w-4 text-white" />}
              </div>
              <div className={`flex-1 max-w-[80%] ${message.isBot ? '' : 'text-right'}`}>
                <div className={`p-3 rounded-2xl ${
                  message.isBot 
                    ? 'bg-white/10 text-white' 
                    : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white ml-auto'
                } inline-block`}>
                  <p className="text-sm leading-relaxed">{message.content}</p>
                </div>
                <p className={`text-xs text-white/50 mt-1 ${message.isBot ? '' : 'text-right'}`}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing Indicator */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-3"
          >
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-green-500 to-teal-600 flex items-center justify-center">
              <Bot className="h-4 w-4 text-white" />
            </div>
            <div className="bg-white/10 p-3 rounded-2xl">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Responses */}
      {messages.length === 1 && (
        <div className="px-4 pb-2">
          <div className="flex flex-wrap gap-2">
            {[t('howHasYourDay'), t('oneThingGrateful'), t('anythingOnMind')].map((starter, index) => (
              <button
                key={index}
                onClick={() => handleQuickResponse(starter)}
                className="px-3 py-1 bg-white/10 text-white/80 rounded-full text-xs hover:bg-white/20 transition-colors"
              >
                {starter}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="p-4 border-t border-white/20">
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
        placeholder={t('chatPlaceholder')}
            className="flex-1 p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-green-400"
            disabled={isTyping}
          />
          <button
            onClick={handleSendMessage}
            disabled={!input.trim() || isTyping}
            className="p-3 bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-lg hover:from-green-600 hover:to-teal-700 focus:outline-none focus:ring-2 focus:ring-green-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
        <p className="text-white/50 text-xs mt-2 text-center">
          <Sparkles className="h-3 w-3 inline mr-1" />
          AI-powered emotional support - always here to listen
        </p>
      </div>
    </motion.div>
  );
}