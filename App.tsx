/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import LoginPage from './components/LoginPage';
import { UserProfile, Language } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Handshake } from 'lucide-react';

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [language, setLanguage] = useState<Language>('en');
  const [isReady, setIsReady] = useState(false);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('voiceless_user');
    const savedLang = localStorage.getItem('voiceless_lang');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    if (savedLang) {
      setLanguage(savedLang as Language);
    }
    
    // Show splash for 2 seconds
    const timer = setTimeout(() => {
      setShowSplash(false);
      setIsReady(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (profile: UserProfile) => {
    setUser(profile);
    localStorage.setItem('voiceless_user', JSON.stringify(profile));
  };

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('voiceless_lang', lang);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('voiceless_user');
  };

  return (
    <AnimatePresence mode="wait">
      {showSplash ? (
        <motion.div
          key="splash"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 flex flex-col items-center justify-center bg-primary text-primary-foreground z-50"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
            className="flex flex-col items-center gap-4"
          >
            <motion.div 
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, -5, 5, 0]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-24 h-24 bg-white/20 rounded-3xl flex items-center justify-center backdrop-blur-sm"
            >
              <Handshake className="w-12 h-12 text-white" />
            </motion.div>
            <div className="text-center">
              <h1 className="text-5xl font-black tracking-tighter mb-1">ECHOBRIDGE</h1>
              <p className="text-white/80 font-medium italic">“Connecting People Beyond Words”</p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="absolute bottom-12"
          >
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-white rounded-full animate-bounce [animation-delay:-0.3s]"></div>
              <div className="w-2 h-2 bg-white rounded-full animate-bounce [animation-delay:-0.15s]"></div>
              <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
            </div>
          </motion.div>
        </motion.div>
      ) : !user ? (
        <motion.div
          key="login"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="w-full h-full"
        >
          <LoginPage 
            onLogin={handleLogin} 
            language={language} 
            onLanguageChange={handleLanguageChange} 
          />
        </motion.div>
      ) : (
        <motion.div
          key="dashboard"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="w-full h-full"
        >
          <Dashboard 
            user={user} 
            onLogout={handleLogout} 
            language={language} 
            onLanguageChange={handleLanguageChange} 
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
