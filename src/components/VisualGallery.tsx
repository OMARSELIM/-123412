import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, Eye, Lock, ChevronLeft, ChevronRight, X, Info, Layers
} from "lucide-react";
import { GALLERY_ITEMS, getGalleryItemForScene, GalleryItem } from "../galleryData";

interface VisualGalleryProps {
  currentSceneId: string;
  sceneText?: string;
  sceneTitle?: string;
  unlockedIds: string[];
  isAiStory?: boolean;
}

export default function VisualGallery({ 
  currentSceneId, 
  sceneText, 
  sceneTitle, 
  unlockedIds,
  isAiStory = false
}: VisualGalleryProps) {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  // Get active item for the current scene
  const activeItem = getGalleryItemForScene(currentSceneId, sceneText, sceneTitle);

  // Total count of predefined items
  const allPredefinedItems = Object.values(GALLERY_ITEMS).filter(
    item => !item.id.startsWith("ai_") || item.id === "ai_mystery"
  );
  
  return (
    <div className="space-y-6" dir="rtl">
      {/* 1. Active Scene Visual Frame */}
      {activeItem && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-stone-950/90 border border-stone-900 rounded-2xl p-4 shadow-2xl relative overflow-hidden group"
        >
          {/* Decorative Corner Film Burns */}
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-amber-900/30 rounded-tr-xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-amber-900/30 rounded-bl-xl pointer-events-none" />

          {/* Header */}
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] uppercase font-mono text-amber-500 font-bold tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-600 animate-pulse" />
              أجواء إيماجين البصرية
            </span>
            <span className="px-2 py-0.5 bg-stone-900 text-stone-400 text-[9px] rounded border border-stone-800 font-mono">
              {activeItem.type}
            </span>
          </div>

          {/* Polaroid-style Image Area */}
          <div className="relative aspect-[4/3] bg-black rounded-lg overflow-hidden border border-stone-900/80 group-hover:border-stone-800 transition-colors">
            <img 
              src={activeItem.imageUrl} 
              alt={activeItem.title} 
              className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-75 transition-all duration-700 ease-out"
              referrerPolicy="no-referrer"
            />
            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-90" />

            {/* Quick Inspect Button */}
            <button 
              onClick={() => setSelectedItem(activeItem)}
              className="absolute bottom-3 left-3 p-2 bg-stone-950/80 hover:bg-amber-950/40 border border-stone-800 hover:border-amber-900 text-stone-300 hover:text-amber-400 rounded-lg transition-all text-xs flex items-center gap-1 shadow-md cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>تكبير اللقطة 🔍</span>
            </button>
          </div>

          {/* Caption Details */}
          <div className="mt-3.5 text-right space-y-1.5">
            <h4 className="text-sm font-serif font-bold text-stone-200 group-hover:text-amber-500 transition-colors">
              {activeItem.title}
            </h4>
            <p className="text-xs text-stone-400 leading-relaxed italic line-clamp-2">
              "{activeItem.description}"
            </p>
          </div>

          {/* AI Blueprint Prompt (in footer) */}
          <div className="mt-4 pt-3 border-t border-stone-900/60 text-right">
            <span className="text-[9px] font-mono text-stone-500 block mb-1">تعليمات التوليد الفنية (Imagen Prompt):</span>
            <p className="text-[10px] font-mono text-stone-600 bg-black/40 p-2 rounded border border-stone-900 leading-normal overflow-x-auto whitespace-pre-wrap select-all select-none">
              {activeItem.promptUsed}
            </p>
          </div>
        </motion.div>
      )}

      {/* 2. Mini horizontal checklist album of unlocked items */}
      <div className="bg-stone-950/80 border border-stone-900 rounded-2xl p-4 shadow-xl space-y-3">
        <div className="flex justify-between items-center border-b border-stone-900 pb-2">
          <h4 className="text-xs font-serif font-bold text-stone-300 flex items-center gap-1">
            <Layers className="w-3.5 h-3.5 text-stone-500" />
            <span>لقطات الذاكرة المفتوحة ({unlockedIds.length} / {allPredefinedItems.length})</span>
          </h4>
          <span className="text-[10px] font-mono text-amber-600 font-bold bg-amber-950/20 px-1.5 py-0.5 rounded">
            {Math.round((unlockedIds.length / allPredefinedItems.length) * 100)}%
          </span>
        </div>

        <p className="text-[10px] text-stone-500 leading-relaxed">
          تنكشف الصور تلقائياً عند زيارتك للمواقع والشخصيات المختلفة خلال مسار اللعب. حاول تجربة خيارات ومسارات بديلة لفتح الألبوم بأكمله!
        </p>

        {/* Thumbnail Grid */}
        <div className="grid grid-cols-4 gap-2 pt-1">
          {allPredefinedItems.map((item) => {
            const isUnlocked = unlockedIds.includes(item.id);
            return (
              <div 
                key={item.id}
                className="relative aspect-square rounded-lg overflow-hidden border border-stone-900 bg-stone-900/20 cursor-pointer group"
                onClick={() => {
                  if (isUnlocked) {
                    setSelectedItem(item);
                  }
                }}
                title={isUnlocked ? item.title : "لقطة مغلَّفة بالغموض - لم تكتشفها بعد"}
              >
                {isUnlocked ? (
                  <>
                    <img 
                      src={item.imageUrl} 
                      alt={item.title} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                  </>
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-black/60 text-stone-700">
                    <Lock className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="relative max-w-2xl w-full bg-stone-950 border border-stone-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col p-6 md:p-8"
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 left-4 p-2 bg-stone-900 hover:bg-stone-800 border border-stone-800 text-stone-400 hover:text-stone-100 rounded-xl transition-colors cursor-pointer"
                aria-label="إغلاق"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Title Header */}
              <div className="text-right border-b border-stone-900 pb-3 mb-4">
                <span className="text-[10px] text-amber-500 font-mono font-bold tracking-wider uppercase">سجل اللقطات البصرية (Imagen AI)</span>
                <h3 className="text-base md:text-lg font-serif font-bold text-stone-100 mt-1">{selectedItem.title}</h3>
              </div>

              {/* Large Image Frame */}
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-stone-900 bg-black">
                <img 
                  src={selectedItem.imageUrl} 
                  alt={selectedItem.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 right-4 px-2 py-0.5 bg-black/80 border border-stone-800 rounded text-[10px] font-mono text-stone-400">
                  {selectedItem.type}
                </div>
              </div>

              {/* Description & Commentary */}
              <div className="mt-5 text-right space-y-4">
                <div className="p-4 bg-stone-900/30 border border-stone-900 rounded-2xl relative">
                  <div className="absolute top-0 right-0 p-3 opacity-[0.02]">
                    <Sparkles className="w-12 h-12 text-amber-600" />
                  </div>
                  <h4 className="text-xs font-serif font-bold text-stone-400 mb-1">تعليق د. رفعت إسماعيل:</h4>
                  <p className="text-sm text-stone-200 font-serif leading-relaxed italic pr-2 border-r-2 border-amber-900/40">
                    "{selectedItem.description}"
                  </p>
                </div>

                {/* Prompt Blueprint */}
                <div className="space-y-1.5 text-right bg-black/50 p-4 rounded-2xl border border-stone-900/80">
                  <span className="text-[10px] font-mono text-stone-500 flex items-center gap-1">
                    <Info className="w-3.5 h-3.5 text-stone-600 animate-pulse" />
                    تعليمات التوليد الكامنة بالذكاء الاصطناعي (Imagen AI Generation Blueprint):
                  </span>
                  <p className="text-[11px] font-mono text-stone-400 leading-normal bg-black/20 p-2 rounded border border-stone-900/60 break-words select-all">
                    {selectedItem.promptUsed}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
