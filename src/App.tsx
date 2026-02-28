import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Brain, BookOpen, RotateCcw, ChevronLeft, ChevronRight, Ghost, Skull, Flame, Sword, Shield, Cigarette, Briefcase, Save, FolderOpen } from 'lucide-react';
import { SCENES, INITIAL_STATE, Scene } from './gameData';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [gameState, setGameState] = useState(INITIAL_STATE);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const currentScene = SCENES[gameState.currentSceneId] || SCENES['start'];

  // Typewriter effect
  useEffect(() => {
    let i = 0;
    setDisplayedText('');
    setIsTyping(true);
    const text = currentScene.text;
    
    const interval = setInterval(() => {
      setDisplayedText((prev) => prev + text.charAt(i));
      i++;
      if (i >= text.length) {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [currentScene.text]);

  const handleChoice = (choice: any) => {
    if (isTyping) {
      setDisplayedText(currentScene.text);
      setIsTyping(false);
      return;
    }

    let newState = {
      ...gameState,
      currentSceneId: choice.nextScene,
      history: [...gameState.history, gameState.currentSceneId],
    };

    if (choice.action) {
      newState = choice.action(newState);
    }

    setGameState(newState);
  };

  const resetGame = () => {
    setGameState(INITIAL_STATE);
  };

  const saveGame = () => {
    localStorage.setItem('ma_wara_tabia_save', JSON.stringify(gameState));
    alert('تم حفظ التقدم بنجاح');
  };

  const loadGame = () => {
    const saved = localStorage.getItem('ma_wara_tabia_save');
    if (saved) {
      setGameState(JSON.parse(saved));
    } else {
      alert('لا يوجد ملف حفظ');
    }
  };

  const itemIcons: Record<string, any> = {
    'سيجارة': Cigarette,
    'شمعة': Flame,
    'سكين المطبخ': Sword,
    'تعويذة حماية': Shield,
  };

  return (
    <div className="min-h-screen bg-black text-stone-200 font-serif selection:bg-stone-700 selection:text-white overflow-hidden relative" dir="rtl">
      {/* Background Image with Overlay */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScene.background}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 z-0"
        >
          <img
            src={currentScene.background}
            alt="background"
            className="w-full h-full object-cover grayscale opacity-40 scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-radial-gradient(circle at center, transparent 0%, black 100%) opacity-60" />
          <div className="absolute inset-0 bg-black/40" />
        </motion.div>
      </AnimatePresence>

      {/* Grainy Texture Overlay */}
      <div className="absolute inset-0 pointer-events-none z-10 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />

      {/* Header / Stats */}
      <header className="relative z-20 p-6 flex justify-between items-center max-w-5xl mx-auto">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 group">
            <div className="relative">
              <Heart className={cn("w-5 h-5 text-red-900 group-hover:scale-110 transition-transform", gameState.health < 30 && "animate-pulse")} />
              {gameState.health < 30 && <div className="absolute inset-0 bg-red-500/20 blur-md rounded-full" />}
            </div>
            <div className="h-1.5 w-24 bg-stone-900 rounded-full overflow-hidden border border-stone-800">
              <motion.div 
                className="h-full bg-red-900" 
                initial={{ width: '100%' }}
                animate={{ width: `${gameState.health}%` }}
              />
            </div>
            <span className="text-[10px] uppercase tracking-widest opacity-50 font-mono">القلب {gameState.health}%</span>
          </div>

          <div className="flex items-center gap-2 group">
            <Brain className="w-5 h-5 text-blue-900 group-hover:scale-110 transition-transform" />
            <div className="h-1.5 w-24 bg-stone-900 rounded-full overflow-hidden border border-stone-800">
              <motion.div 
                className="h-full bg-blue-900" 
                initial={{ width: '100%' }}
                animate={{ width: `${gameState.sanity}%` }}
              />
            </div>
            <span className="text-[10px] uppercase tracking-widest opacity-50 font-mono">العقل {gameState.sanity}%</span>
          </div>

          {/* Inventory */}
          <div className="flex items-center gap-3 mr-4 border-r border-stone-800 pr-6">
            <Briefcase className="w-4 h-4 opacity-30" />
            <div className="flex gap-2">
              <AnimatePresence>
                {gameState.inventory.map((item, idx) => {
                  const Icon = itemIcons[item] || BookOpen;
                  return (
                    <motion.div
                      key={`${item}-${idx}`}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="group relative"
                    >
                      <div className="p-1.5 bg-stone-900/50 rounded-lg border border-stone-800 hover:border-stone-600 transition-colors cursor-help">
                        <Icon className="w-4 h-4 text-stone-400 group-hover:text-stone-100" />
                      </div>
                      <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 px-2 py-1 bg-stone-900 text-[10px] rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 border border-stone-800">
                        {item}
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={saveGame}
            className="p-2 hover:bg-stone-900/50 rounded-full transition-colors group"
            title="حفظ اللعبة"
          >
            <Save className="w-5 h-5 opacity-50 group-hover:opacity-100 transition-opacity" />
          </button>
          <button 
            onClick={loadGame}
            className="p-2 hover:bg-stone-900/50 rounded-full transition-colors group"
            title="تحميل اللعبة"
          >
            <FolderOpen className="w-5 h-5 opacity-50 group-hover:opacity-100 transition-opacity" />
          </button>
          <button 
            onClick={resetGame}
            className="p-2 hover:bg-stone-900/50 rounded-full transition-colors group"
            title="إعادة المحاولة"
          >
            <RotateCcw className="w-5 h-5 opacity-50 group-hover:opacity-100 transition-opacity" />
          </button>
          <div className="text-right">
            <h1 className="text-sm font-bold tracking-tighter uppercase opacity-80">ما وراء الطبيعة</h1>
            <p className="text-[10px] opacity-40 font-mono">د. رفعت إسماعيل</p>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-20 flex flex-col items-center justify-center min-h-[calc(100vh-160px)] px-6">
        <div className="max-w-2xl w-full">
          {/* Narrative Box */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-stone-950/80 backdrop-blur-sm border border-stone-800/50 p-8 md:p-12 rounded-2xl shadow-2xl relative overflow-hidden"
          >
            {/* Decorative Corner */}
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Ghost className="w-12 h-12" />
            </div>

            <div className="min-h-[120px] mb-12">
              <p className="text-xl md:text-2xl leading-relaxed text-stone-300 italic">
                {displayedText}
                {isTyping && <span className="inline-block w-1 h-6 bg-stone-500 animate-pulse mr-1" />}
              </p>
            </div>

            {/* Choices */}
            <div className="grid gap-3">
              {currentScene.choices.map((choice, idx) => (
                <motion.button
                  key={idx}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5 + idx * 0.1 }}
                  onClick={() => handleChoice(choice)}
                  className="group flex items-center justify-between p-4 rounded-xl border border-stone-800 hover:border-stone-600 hover:bg-stone-900/50 transition-all text-right"
                >
                  <span className="text-stone-400 group-hover:text-stone-100 transition-colors">
                    {choice.text}
                  </span>
                  <ChevronLeft className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Footer Info */}
          <div className="mt-8 flex justify-between items-center px-4 opacity-30 text-[10px] font-mono tracking-widest uppercase">
            <div className="flex items-center gap-2">
              <BookOpen className="w-3 h-3" />
              <span>الفصل الأول: البداية</span>
            </div>
            <div>
              {gameState.history.length > 0 && `الخطوة: ${gameState.history.length}`}
            </div>
          </div>
        </div>
      </main>

      {/* Ambient Audio Visualizer (Fake) */}
      <div className="fixed bottom-0 left-0 right-0 h-1 flex items-end gap-0.5 px-1 opacity-20">
        {Array.from({ length: 100 }).map((_, i) => (
          <motion.div
            key={i}
            className="flex-1 bg-stone-500"
            animate={{ height: [2, Math.random() * 20 + 2, 2] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.05 }}
          />
        ))}
      </div>

      {/* Vignette Effect */}
      <div className="fixed inset-0 pointer-events-none shadow-[inset_0_0_150px_rgba(0,0,0,0.9)] z-30" />
    </div>
  );
}
