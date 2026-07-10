import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Heart, Brain, BookOpen, RotateCcw, ChevronLeft, ChevronRight, Ghost, Skull, 
  Flame, Sword, Shield, Briefcase, Save, FolderOpen, Glasses, Watch, Mail, 
  Sparkles, Volume2, VolumeX, Key, Compass, Battery, Zap, Map, MapPin, X, 
  Info, CheckCircle2, Lock, User, FileText, Activity, Coffee, Moon, Sparkle
} from "lucide-react";
import { SCENES, INITIAL_STATE } from "./gameData";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { getGalleryItemForScene, GALLERY_ITEMS } from "./galleryData";
import VisualGallery from "./components/VisualGallery";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const SCENE_METADATA: Record<string, { name: string; location: string; chapter: string; chapterNum: number }> = {
  start: { name: "شقة المنيل", location: "القاهرة", chapter: "نذير في القاهرة", chapterNum: 1 },
  friend_maggie: { name: "اتصال ماجي ماكيلوب", location: "اسكتلندا (عبر الهاتف)", chapter: "نذير في القاهرة", chapterNum: 1 },
  maggie_travels: { name: "استدعاء ماجي لمصر", location: "مطار القاهرة", chapter: "نذير في القاهرة", chapterNum: 1 },
  enemy_lucifer: { name: "رسالة لوسيفر المظلمة", location: "عتبة الشقة", chapter: "نذير في القاهرة", chapterNum: 1 },
  phone_call: { name: "استغاثة عزت الهاتفية", location: "شقة المنيل", chapter: "نذير في القاهرة", chapterNum: 1 },
  ignore_phone: { name: "تجاهل الهاتف وصمت المنزل", location: "ممر الشقة", chapter: "نذير في القاهرة", chapterNum: 1 },
  stay_home: { name: "محاولة القراءة في الظلام", location: "الصالون", chapter: "نذير في القاهرة", chapterNum: 1 },
  prepare_defense: { name: "التأهب بالسكين والشمعة", location: "مطبخ الشقة", chapter: "نذير في القاهرة", chapterNum: 1 },
  bathroom_horror: { name: "مرآة الحمام الملطخة بالدماء", location: "حمام الشقة", chapter: "نذير في القاهرة", chapterNum: 1 },
  escape_apartment: { name: "الهروب والفرار إلى الريف", location: "سلالم المنيل", chapter: "نذير في القاهرة", chapterNum: 1 },
  lock_door: { name: "أوهام خلف الباب الموصد", location: "شقة المنيل", chapter: "نذير في القاهرة", chapterNum: 1 },
  window_horror: { name: "رؤية نفسي المتسلقة", location: "نافذة الطابق الثالث", chapter: "نذير في القاهرة", chapterNum: 1 },
  ghost_encounter: { name: "بخار المرآة المريب", location: "ممر الشقة", chapter: "نذير في القاهرة", chapterNum: 1 },
  
  travel_to_village: { name: "الوصول لكفر علوان وضباب الريف", location: "مدخل كفر علوان", chapter: "أساطير كفر علوان", chapterNum: 2 },
  village_fields: { name: "حقول الذرة وهمسات النداهة", location: "حقول كفر علوان", chapter: "أساطير كفر علوان", chapterNum: 2 },
  follow_naddaha: { name: "تتبع النداهة نحو المياه الساكنة", location: "ترعة كفر علوان", chapter: "أساطير كفر علوان", chapterNum: 2 },
  maggie_naddaha_save: { name: "قهر وهم النداهة بنصيحة ماجي", location: "حقول كفر علوان", chapter: "أساطير كفر علوان", chapterNum: 2 },
  escape_naddaha: { name: "الغرق في مياه الترعة الباردة", location: "ترعة كفر علوان", chapter: "أساطير كفر علوان", chapterNum: 2 },
  glasses_naddaha: { name: "كشف المكبر الصوتي بالنظارة الطبية", location: "حقول كفر علوان", chapter: "أساطير كفر علوان", chapterNum: 2 },
  smash_speaker: { name: "تحطيم المكبر والحصول على بطارية", location: "حقول كفر علوان", chapter: "أساطير كفر علوان", chapterNum: 2 },
  resist_naddaha: { name: "قهر النداهة بالصلابة النفسية", location: "حقول كفر علوان", chapter: "أساطير كفر علوان", chapterNum: 2 },
  village_cafe: { name: "المقهى الشعبي والشيخ حسنين", location: "مقهى كفر علوان", chapter: "أساطير كفر علوان", chapterNum: 2 },
  drink_tea: { name: "شرب الشاي الصعيدي المترصد", location: "مقهى كفر علوان", chapter: "أساطير كفر علوان", chapterNum: 2 },
  spy_look: { name: "تتبع عباءة لوسيفر المظلمة", location: "خارج المقهى", chapter: "أساطير كفر علوان", chapterNum: 2 },
  village_cafe_back: { name: "استجواب الشيخ حسنين عن المفتاح", location: "مقهى كفر علوان", chapter: "أساطير كفر علوان", chapterNum: 2 },
  ask_jathoum: { name: "أسرار الجاثوم والتميمة العاجية", location: "مقهى كفر علوان", chapter: "أساطير كفر علوان", chapterNum: 2 },
  bribe_hassanein: { name: "مقايضة الساعة بخريطة السراديب", location: "مقهى كفر علوان", chapter: "أساطير كفر علوان", chapterNum: 2 },
  persuade_hassanein: { name: "معرفة سر نقش الهلال والعساس", location: "مقهى كفر علوان", chapter: "أساطير كفر علوان", chapterNum: 2 },
  
  inside_tomb: { name: "دخول المقبرة الأثرية والظلام المطبق", location: "المقبرة الأثرية", chapter: "في أعماق المجهول", chapterNum: 3 },
  secret_catacomb: { name: "السرداب السري ومختبر لوسيفر الكيميائي", location: "السراديب السفلية", chapter: "في أعماق المجهول", chapterNum: 3 },
  gather_gas: { name: "محاولة جمع عينة الغاز المهلوس", location: "السراديب السفلية", chapter: "في أعماق المجهول", chapterNum: 3 },
  escape_gas_success: { name: "النجاة وإفشال مؤامرة لوسيفر الكبرى", location: "كفر علوان", chapter: "في أعماق المجهول", chapterNum: 3 },
  escape_gas_fail: { name: "كوابيس الغاز الأحمر المميتة", location: "السراديب السفلية", chapter: "في أعماق المجهول", chapterNum: 3 },
  burn_notes: { name: "إشعال النار وتدمير مؤامرة لوسيفر", location: "السراديب السفلية", chapter: "في أعماق المجهول", chapterNum: 3 },
  iron_hatch: { name: "فتح البوابة الحديدية ومواجهة الجاثوم", location: "غرفة الجاثوم السفلى", chapter: "في أعماق المجهول", chapterNum: 3 },
  jathoum_amulet: { name: "طرد الجاثوم وتوهج التميمة العاجية", location: "غرفة الجاثوم السفلى", chapter: "في أعماق المجهول", chapterNum: 3 },
  save_father_notes: { name: "استعادة مذكرات الوالد المفقودة منذ زمن", location: "غرفة الجاثوم السفلى", chapter: "في أعماق المجهول", chapterNum: 3 },
  jathoum_will: { name: "دحر الجاثوم بقوة العقل والتحليل العلمي", location: "غرفة الجاثوم السفلى", chapter: "في أعماق المجهول", chapterNum: 3 },
  jathoum_death: { name: "الاستسلام لشلل الجاثوم وكوابيسه المميتة", location: "غرفة الجاثوم السفلى", chapter: "في أعماق المجهول", chapterNum: 3 },
  feel_walls: { name: "تحسس الجدران النابضة وانطباق المقبرة", location: "المقبرة الأثرية", chapter: "في أعماق المجهول", chapterNum: 3 },
  feel_walls_death: { name: "مطحنة الموت وسحق العظام بالداخل", location: "المقبرة الأثرية", chapter: "في أعماق المجهول", chapterNum: 3 },
  press_crescent: { name: "النجاة السحرية بالضغط على نقش الهلال", location: "المقبرة الأثرية", chapter: "في أعماق المجهول", chapterNum: 3 },
  match_light: { name: "إشعال الثقاب ورؤية عزت بعيونه البيضاء", location: "المقبرة الأثرية", chapter: "في أعماق المجهول", chapterNum: 3 },
  wake_ezzat: { name: "تلاشي عزت واليد الباردة الممسكة بالكاحل", location: "المقبرة الأثرية", chapter: "في أعماق المجهول", chapterNum: 3 },
  find_exit: { name: "تجاوز الصخور والفرار من فجوة السقف", location: "كفر علوان", chapter: "في أعماق المجهول", chapterNum: 3 },
  gather_info: { name: "دراسة المخطوطات القديمة ببيت عزت", location: "بيت عزت بكفر علوان", chapter: "في أعماق المجهول", chapterNum: 3 },
  inside_tomb_protected: { name: "تلاوة تعويذة الحماية وقهر الوحش", location: "المقبرة الأثرية", chapter: "في أعماق المجهول", chapterNum: 3 },
  
  game_over_heart: { name: "استسلام قلب رفعت الواهن للموت المفاجئ", location: "النهايات الحزينة", chapter: "النهاية والمصير", chapterNum: 4 }
};

const getSceneMetadata = (sceneId: string, scene?: any) => {
  if (SCENE_METADATA[sceneId]) {
    return SCENE_METADATA[sceneId];
  }
  const name = scene?.journalEntry 
    ? (scene.journalEntry.substring(0, 30) + "...") 
    : (sceneId === "start" ? "شقة المنيل" : "موقف غامض");
  
  let chapter = "في أعماق المغامرة";
  let chapterNum = 2;
  if (sceneId.includes("tomb") || sceneId.includes("catacomb") || sceneId.includes("jathoum") || sceneId.includes("gas") || sceneId.includes("crescent") || sceneId.includes("ezzat") || sceneId.includes("exit")) {
    chapter = "في أعماق المجهول";
    chapterNum = 3;
  } else if (sceneId.includes("friend") || sceneId.includes("maggie") || sceneId.includes("lucifer") || sceneId.includes("phone") || sceneId.includes("stay") || sceneId.includes("apartment") || sceneId.includes("horror") || sceneId.includes("ghost")) {
    chapter = "نذير في القاهرة";
    chapterNum = 1;
  } else if (sceneId.includes("village") || sceneId.includes("fields") || sceneId.includes("naddaha") || sceneId.includes("cafe") || sceneId.includes("hassanein")) {
    chapter = "أساطير كفر علوان";
    chapterNum = 2;
  }

  return {
    name,
    location: "كفر علوان",
    chapter,
    chapterNum
  };
};

const SCENE_HINTS: Record<string, string> = {
  start: "الاتصال بصديق عاقل ومقرب كماجي قد يزيل غيوم الخوف والريبة مبكراً، بينما رسائل التهديد من لوسيفر المظلم تتطلب التأهب والفرار لا الاستسلام لشلل المنزل.",
  friend_maggie: "صوت ماجي يذكرني بأن العقل سلاحنا المنيع. الاستعانة بدعمها وحضورها لمصر قد يكون صمام الأمان الوحيد في ظلمات كفر علوان.",
  maggie_travels: "لقد قررت ماجي الحضور. وجودها صمام أمان عظيم، لكن السفر لكفر علوان بات حتمياً الآن لبدء التحقيق الفعلي.",
  enemy_lucifer: "لوسيفر يستمتع بألاعيب الخوف النفسية. تمزيق رسالته والمضي قدماً يثبت صلابتي، أما حبس نفسي داخل الجدران فلن يدفع المجهول.",
  phone_call: "عزت يستغيث ومواجهته في كفر علوان أفضل من البقاء أسير جدران شقتي الباردة.",
  ignore_phone: "الصمت مريب وهناك طاقة غريبة تقف خلفي.. تذكر يا رفعت، الحذر واجب لكن الاختباء خلف الباب قد يمنحني وقتاً كافياً للتأهب.",
  travel_to_village: "كفر علوان مليئة بالأسرار.. المقبرة تبدو مصيدة مظلمة، ربما استكشاف الحقول الخضراء أو سؤال العجائز في المقهى يمنحني الأدوات والعتاد المناسب لإنارة طريقي قبل الدخول للمجهول.",
  village_fields: "النداهة تحاكي صوت شيراز لتسلبي عقلي ونظارتي الطبية كشفت الخدعة البصرية علمياً بمكبرات صوت مخبأة! تحطيمها قد يوفر بطارية كشاف تضيء عتمة القبر، وتلاوة الذكر الحكيم تمد روحي بثبات نفسي منيع.",
  follow_naddaha: "التنويم المغناطيسي يشتد.. إن كنت تحمل نصائح ماجي العقلانية فافزع إليها فوراً لتنقذك، أو استعد للسقوط المحتم في مياه الترعة الآسنة.",
  glasses_naddaha: "كشف المنطق مكبر الصوت المخبأ، تحطيمها سيوفر لي بطارية كشاف لا غنى عنها في عتمة المقابر القادمة.",
  resist_naddaha: "الثبات النفسي هو درع العقل، حان الوقت للمضي قدماً في طريق المقبرة بقلب واثق.",
  village_cafe: "الشيخ حسنين يحمل مفاتيح اللعبة. إن ملكت ساعة جيب عتيقة، فقايضه بها لتحصل على خريطة السراديب الحجرية، وإلا فالتحدث بوقار العلم سيكشف لك أسرار حيل لوسيفر، أو اشرب بعض الشاي الساخن لتسترد طاقتك.",
  drink_tea: "العيون تلاحقني.. الالتفات بحذر وسرعة قد يكشف لوسيفر المترصد ويدع لك دليلاً كالمفتاح الحديدي القديم.",
  spy_look: "المفتاح الحديدي المتروك على النافذة له أهمية بالغة.. الاستيلاء عليه سيفك رموزاً مستعصية مع الشيخ حسنين.",
  village_cafe_back: "مفتاح الجاثوم السري مرعب، سؤاله عن سبل التغلب على شلل الكابوس سيزودني بتميمة حماية حتمية.",
  ask_jathoum: "التميمة العاجية في حوزتي الآن. حان الوقت للذهاب نحو المقبرة لخوض المواجهة الحتمية.",
  bribe_hassanein: "الخريطة الحجرية في حوزتي.. طريقي نحو المقبرة بات مكشوف المعالم والأفخاخ.",
  persuade_hassanein: "معرفة نقش الهلال هي سلاحي السري في حال انطبقت جدران القبر. سأتوجه للمقبرة وأنا مطمئن البال.",
  inside_tomb: "عتمة مطبقة! خريطة السراديب المكتشفة تفتح طريقي السري الآمن، والمفتاح القديم يفتح سرداب الجاثوم، وإلا فعود الثقاب هو خياري الوحيد لإنارة عتمة المكان.",
  secret_catacomb: "مؤامرة الغاز الأحمر المهلوس هنا.. استخدام قارورتي الطبية لجمع عينة كيميائية سيخرس لوسيفر أمام الهيئات العلمية كلياً.",
  gather_gas: "الغاز السام ينفث! التحلي بتميمة الشيخ حسنين أو نصائح ماجي سيسمح لي بالوصول لمخرج الطوارئ والفرار من الفخ المميت.",
  iron_hatch: "شلل النوم والجاثوم يجثمان على صدري! استخدام التميمة العاجية للشيخ حسنين أو توظيف ثباتي النفسي لتفكيك وهم الشلل علمياً هو سبيل خلاصي الوحيد، وإلا فالاستسلام يقود للموت.",
  feel_walls: "الجدران تنطبق لتطحن عظامي! تذكر يا رفعت نصيحة الشيخ حسنين.. ابحث عن نقش الهلال على الجدار الأيمن واضغط عليه لتنقذ حياتك.",
  match_light: "عزت أمامي بعيون بيضاء! إيقاظه قد يكون وهماً طينياً خطيراً، البحث عن فجوة السقف للهرب السريع هو الحل العقلاني الحاسم.",
  stay_home: "صوت الخدش على الزجاج مريب! البحث عن سكين المطبخ وشمعة يمنحاني قدرة على الدفاع والتأهب بدلاً من الفضول المهلك.",
  prepare_defense: "تسلل مياه الحمام ينذر بالخطر! الهروب من المنزل بأكمله والتوجه لكفر علوان خير من البقاء لتواجه أوهام مرآة الحمام المروعة."
};

const getSceneHint = (sceneId: string): string => {
  return SCENE_HINTS[sceneId] || "مستشعرات عقلي المتعب تخبرني أن الحل يكمن في تغليب العقل على العاطفة، ودراسة الخيارات المتاحة بتأنٍ شديد.";
};

const SPOOKY_LOADING_QUOTES = [
  "دعني أشعل سيجارة كليوباترا ريثما يقوم عقلي المتعب بتحليل هذه المهزلة الجديدة...",
  "الظلام دامس، وعود الثقاب الواهن يكاد ينطفئ تحت رمال سقارة الكثيفة...",
  "شلل تام يجتاح أطرافي.. هل هو الجاثوم أم مجرد تشنج عضلي يسهل تفسيره طبياً؟",
  "طبيب أمراض دم مصاب بضيق تنفس وجودي، يبحث عن أسطورة مجهولة في قلب الليل...",
  "العقل هو درعنا الأقوى.. والسيجارة كليوباترا هي سلاحنا الكيميائي المساعد.",
  "أنا أصلح لكل شيء عدا هذه المغامرات السخيفة والمساخيط المرعبة..."
];

export default function App() {
  const [view, setView] = useState<"hub" | "play_naddaha" | "play_ai">("hub");
  
  // Naddaha Gameplay States
  const [gameState, setGameState] = useState(INITIAL_STATE);
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  
  // Sound & Visuals
  const [isMuted, setIsMuted] = useState(true);
  const [shake, setShake] = useState(false);
  const [flash, setFlash] = useState(false);
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [hubSelectedGalleryItem, setHubSelectedGalleryItem] = useState<any | null>(null);
  const [smokeMessage, setSmokeMessage] = useState("");
  const [showHint, setShowHint] = useState(false);

  // AI Story Generator States
  const [customPrompt, setCustomPrompt] = useState("");
  const [aiStoryLoading, setAiStoryLoading] = useState(false);
  const [aiStoryError, setAiStoryError] = useState<string | null>(null);
  const [aiStoryData, setAiStoryData] = useState<any | null>(null);
  const [aiStoryHistory, setAiStoryHistory] = useState<any[]>([]);
  const [aiStoryStats, setAiStoryStats] = useState({ health: 100, sanity: 100 });
  const [aiSmokeMessage, setAiSmokeMessage] = useState("");
  const [completedAdventures, setCompletedAdventures] = useState<string[]>([]);
  const [currentSpookyQuote, setCurrentSpookyQuote] = useState(SPOOKY_LOADING_QUOTES[0]);

  // Statistics State
  const [stats, setStats] = useState<{
    survivalsCount: number;
    endSanities: number[];
    visitedRegions: Record<string, number>;
  }>({
    survivalsCount: 0,
    endSanities: [],
    visitedRegions: {},
  });

  // Visual Gallery State
  const [unlockedGallery, setUnlockedGallery] = useState<string[]>([]);

  const unlockGalleryItem = useCallback((itemId: string) => {
    setUnlockedGallery(prev => {
      if (prev.includes(itemId)) return prev;
      const updated = [...prev, itemId];
      localStorage.setItem("ma_wara_tabia_unlocked_gallery", JSON.stringify(updated));
      return updated;
    });
  }, []);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<{
    droneOsc1: OscillatorNode;
    droneOsc2: OscillatorNode;
    filter: BiquadFilterNode;
    gainNode: GainNode;
  } | null>(null);

  // Load completed adventures and stats from local storage
  useEffect(() => {
    const completed = localStorage.getItem("ma_wara_tabia_completed");
    if (completed) {
      try {
        setCompletedAdventures(JSON.parse(completed));
      } catch (e) {
        console.error(e);
      }
    }

    const existingStats = localStorage.getItem("ma_wara_tabia_game_stats");
    if (existingStats) {
      try {
        const parsed = JSON.parse(existingStats);
        setStats({
          survivalsCount: parsed.survivalsCount || 0,
          endSanities: parsed.endSanities || [],
          visitedRegions: parsed.visitedRegions || {},
        });
      } catch (e) {
        console.error("Error reading game stats", e);
      }
    }

    const savedGallery = localStorage.getItem("ma_wara_tabia_unlocked_gallery");
    if (savedGallery) {
      try {
        setUnlockedGallery(JSON.parse(savedGallery));
      } catch (e) {
        console.error("Error loading unlocked gallery", e);
      }
    } else {
      setUnlockedGallery(["manial_apartment"]);
      localStorage.setItem("ma_wara_tabia_unlocked_gallery", JSON.stringify(["manial_apartment"]));
    }
  }, []);

  // Unlock current scene illustration dynamically
  useEffect(() => {
    if (view === "play_naddaha") {
      const activeItem = getGalleryItemForScene(gameState.currentSceneId);
      if (activeItem) {
        unlockGalleryItem(activeItem.id);
      }
    }
  }, [gameState.currentSceneId, view, unlockGalleryItem]);

  useEffect(() => {
    if (view === "play_ai" && aiStoryData) {
      const activeItem = getGalleryItemForScene("play_ai", aiStoryData.text, aiStoryData.title);
      if (activeItem) {
        unlockGalleryItem(activeItem.id);
      }
    }
  }, [aiStoryData, view, unlockGalleryItem]);

  // Audio System
  const initAudio = () => {
    if (audioCtxRef.current) return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gainNode = ctx.createGain();

      osc1.type = "sawtooth";
      osc1.frequency.setValueAtTime(55, ctx.currentTime);

      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(55.3, ctx.currentTime);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(110, ctx.currentTime);
      filter.Q.setValueAtTime(4, ctx.currentTime);

      const sweepFilter = () => {
        if (!audioCtxRef.current || ctx.state === "closed") return;
        const now = ctx.currentTime;
        filter.frequency.exponentialRampToValueAtTime(70 + Math.random() * 80, now + 6);
        setTimeout(sweepFilter, 6000);
      };
      sweepFilter();

      gainNode.gain.setValueAtTime(isMuted ? 0 : 0.05, ctx.currentTime);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc1.start();
      osc2.start();

      nodesRef.current = {
        droneOsc1: osc1,
        droneOsc2: osc2,
        filter,
        gainNode
      };

      const playEerieNote = () => {
        if (!audioCtxRef.current || ctx.state === "closed") return;
        if (isMuted) {
          setTimeout(playEerieNote, 5000 + Math.random() * 5000);
          return;
        }

        const now = ctx.currentTime;
        const oscBell = ctx.createOscillator();
        const gainBell = ctx.createGain();

        oscBell.type = "sine";
        const freqs = [110, 130.81, 146.83, 164.81, 196, 220, 261.63];
        const randomFreq = freqs[Math.floor(Math.random() * freqs.length)];
        oscBell.frequency.setValueAtTime(randomFreq, now);

        gainBell.gain.setValueAtTime(0, now);
        gainBell.gain.linearRampToValueAtTime(0.015, now + 1.5);
        gainBell.gain.exponentialRampToValueAtTime(0.001, now + 6);

        oscBell.connect(gainBell);
        gainBell.connect(ctx.destination);

        oscBell.start(now);
        oscBell.stop(now + 6.1);

        setTimeout(playEerieNote, 5000 + Math.random() * 5000);
      };
      playEerieNote();

    } catch (err) {
      console.error("Failed to initialize ambient audio:", err);
    }
  };

  useEffect(() => {
    const handleGesture = () => {
      initAudio();
      if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume();
      }
    };
    window.addEventListener("click", handleGesture);
    window.addEventListener("keydown", handleGesture);
    return () => {
      window.removeEventListener("click", handleGesture);
      window.removeEventListener("keydown", handleGesture);
    };
  }, [isMuted]);

  useEffect(() => {
    if (nodesRef.current && audioCtxRef.current) {
      const now = audioCtxRef.current.currentTime;
      nodesRef.current.gainNode.gain.setTargetAtTime(isMuted ? 0 : 0.05, now, 0.2);
    }
  }, [isMuted]);

  // Current Preset Naddaha Scene
  const currentScene = SCENES[gameState.currentSceneId] || SCENES["start"];

  // Record region visits during Naddaha gameplay
  useEffect(() => {
    if (view === "play_naddaha") {
      const meta = getSceneMetadata(gameState.currentSceneId, currentScene);
      if (meta && meta.location) {
        setStats(prev => {
          const updatedRegions = { ...prev.visitedRegions };
          updatedRegions[meta.location] = (updatedRegions[meta.location] || 0) + 1;
          const newStats = {
            ...prev,
            visitedRegions: updatedRegions,
          };
          localStorage.setItem("ma_wara_tabia_game_stats", JSON.stringify(newStats));
          return newStats;
        });
      }
    }
  }, [gameState.currentSceneId, view]);

  // Record region visits during AI gameplay
  useEffect(() => {
    if (view === "play_ai" && aiStoryData) {
      const locationName = aiStoryData.title || customPrompt || "مغامرة ميتافيزيقية";
      setStats(prev => {
        const updatedRegions = { ...prev.visitedRegions };
        updatedRegions[locationName] = (updatedRegions[locationName] || 0) + 1;
        const newStats = {
          ...prev,
          visitedRegions: updatedRegions,
        };
        localStorage.setItem("ma_wara_tabia_game_stats", JSON.stringify(newStats));
        return newStats;
      });
    }
  }, [aiStoryData, view]);

  // Spooky quote timer during AI loading
  useEffect(() => {
    let interval: any;
    if (aiStoryLoading) {
      interval = setInterval(() => {
        setCurrentSpookyQuote(SPOOKY_LOADING_QUOTES[Math.floor(Math.random() * SPOOKY_LOADING_QUOTES.length)]);
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [aiStoryLoading]);

  // Typewriter effect for Naddaha
  useEffect(() => {
    if (view !== "play_naddaha") return;
    let i = 0;
    setDisplayedText("");
    setIsTyping(true);
    const text = currentScene.text;
    
    const interval = setInterval(() => {
      setDisplayedText((prev) => prev + text.charAt(i));
      i++;
      if (i >= text.length) {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 25);

    return () => clearInterval(interval);
  }, [currentScene.text, view]);

  // Reset hint on scene change
  useEffect(() => {
    setShowHint(false);
  }, [gameState.currentSceneId]);

  // Choice Handler (Naddaha)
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

    const healthDropped = newState.health < gameState.health;
    const sanityDropped = newState.sanity < gameState.sanity;
    if (healthDropped || sanityDropped) {
      setShake(true);
      setFlash(true);
      setTimeout(() => setShake(false), 400);
      setTimeout(() => setFlash(false), 400);
    }

    // Check if game over or triumph achieved
    if (choice.nextScene === "inside_tomb_protected" || choice.nextScene === "escape_gas_success" || choice.nextScene === "find_exit") {
      const updatedCompleted = Array.from(new Set([...completedAdventures, "أسطورة النداهة"]));
      setCompletedAdventures(updatedCompleted);
      localStorage.setItem("ma_wara_tabia_completed", JSON.stringify(updatedCompleted));

      // Record survival stats
      const endSanity = newState.sanity;
      setStats(prev => {
        const newStats = {
          ...prev,
          survivalsCount: prev.survivalsCount + 1,
          endSanities: [...prev.endSanities, endSanity]
        };
        localStorage.setItem("ma_wara_tabia_game_stats", JSON.stringify(newStats));
        return newStats;
      });
    }

    setGameState(newState);
  };

  const resetGame = () => {
    setGameState(INITIAL_STATE);
    setShake(false);
    setFlash(false);
    setSmokeMessage("");
  };

  const saveGame = () => {
    localStorage.setItem("ma_wara_tabia_save", JSON.stringify(gameState));
    alert("تم حفظ التقدم بنجاح");
  };

  const loadGame = () => {
    const saved = localStorage.getItem("ma_wara_tabia_save");
    if (saved) {
      setGameState(JSON.parse(saved));
      setView("play_naddaha");
    } else {
      alert("لا يوجد ملف حفظ");
    }
  };

  // Resources Management - Naddaha
  const smokeCigarette = () => {
    if (gameState.health <= 15) {
      setSmokeMessage("قلبي يؤلمني بشدة.. الطبيب (الذي هو أنا) يمنعني من التدخين في هذه الحالة السريرية الحرجة!");
      return;
    }

    const quotes = [
      "نفثة واحدة من سيجارة كليوباترا العتيقة كفيلة بتهدئة خلايا عقلي المتوترة، حتى لو تذمّر الشريان التاجي كعادته. (+20 عقلاً | -10 قلباً)",
      "التدخين يقتل ببطء.. لكني لست متسرعاً على أي حال. على الأقل استعدت بعض هدوئي التحليلي. (+20 عقلاً | -10 قلباً)",
      "طبيب أمراض دم يدخن بنهم في خضم كارثة خارقة للطبيعة.. إنها قمة العقلانية كما ترى! (+20 عقلاً | -10 قلباً)",
      "التبغ يعيد تنظيم كوابيسي.. السكوت يا قلبي الصغير، فالمعركة الكبرى لم تبدأ بعد. (+20 عقلاً | -10 قلباً)"
    ];

    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    
    setGameState(prev => ({
      ...prev,
      health: Math.max(10, prev.health - 10),
      sanity: Math.min(100, prev.sanity + 20)
    }));

    setSmokeMessage(randomQuote);
    setFlash(true);
    setTimeout(() => setFlash(false), 200);
  };

  const drinkTea = () => {
    const quotes = [
      "كوب من الشاي الساخن والمنقذ يعيد تنظيم دورتي الدموية المتعبة ويرمم قلبي وعقلي الضعيف. (+15 للقلب | +15 للعقل)",
      "الشاي هو ترياق الروح والجسد.. حتى في أعتى بقاع الرعب بكفر علوان! (+15 للقلب | +15 للعقل)",
      "رشفة واحدة كفيلة بإقناع عقلي بأن الكوابيس يمكن تفسيرها علمياً بعد غليان الماء. (+15 للقلب | +15 للعقل)"
    ];

    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    
    setGameState(prev => ({
      ...prev,
      health: Math.min(100, prev.health + 15),
      sanity: Math.min(100, prev.sanity + 15)
    }));

    setSmokeMessage(randomQuote);
    setFlash(true);
    setTimeout(() => setFlash(false), 200);
  };

  // AI Custom Story Handlers
  const startAiStory = async (promptText: string) => {
    if (!promptText.trim()) {
      alert("يرجى إدخال تفاصيل أو فكرة الأسطورة أولاً.");
      return;
    }
    setCustomPrompt(promptText);
    setAiStoryLoading(true);
    setAiStoryError(null);
    setAiStoryData(null);
    setAiStoryHistory([]);
    setAiStoryStats({ health: 100, sanity: 100 });
    setAiSmokeMessage("");
    setCurrentSpookyQuote(SPOOKY_LOADING_QUOTES[0]);
    setView("play_ai");

    try {
      const response = await fetch("/api/generate-story", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: promptText }),
      });
      if (!response.ok) {
        throw new Error("فشل الخادم في الاتصال بـ جيميناي لتوليد الأسطورة.");
      }
      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }
      setAiStoryData(data);
    } catch (err: any) {
      setAiStoryError(err.message || "فشل توليد الأسطورة بالذكاء الاصطناعي.");
    } finally {
      setAiStoryLoading(false);
    }
  };

  const chooseAiChoice = async (choice: any) => {
    setAiStoryLoading(true);
    setAiStoryError(null);
    setAiSmokeMessage("");

    // Calculate immediate stats impact
    const nextHealth = Math.max(0, Math.min(100, aiStoryStats.health + (choice.statsImpact?.health || 0)));
    const nextSanity = Math.max(0, Math.min(100, aiStoryStats.sanity + (choice.statsImpact?.sanity || 0)));
    
    setAiStoryStats({ health: nextHealth, sanity: nextSanity });

    if (nextHealth <= 0 || nextSanity <= 0) {
      setAiStoryLoading(false);
      return; // Render will handle game over
    }

    const updatedHistory = [...aiStoryHistory, { text: aiStoryData.text, choiceText: choice.text }];
    setAiStoryHistory(updatedHistory);

    try {
      const response = await fetch("/api/generate-story", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: customPrompt,
          history: updatedHistory,
          choiceTaken: choice
        }),
      });
      if (!response.ok) {
        throw new Error("فشل الخادم في توليد الفصل التالي من الأسطورة المخصصة.");
      }
      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }
      setAiStoryData(data);

      if (data.isEnding && data.endingType === "success") {
        const updatedCompleted = Array.from(new Set([...completedAdventures, data.title || customPrompt]));
        setCompletedAdventures(updatedCompleted);
        localStorage.setItem("ma_wara_tabia_completed", JSON.stringify(updatedCompleted));

        // Record survival stats
        const endSanity = nextSanity;
        setStats(prev => {
          const newStats = {
            ...prev,
            survivalsCount: prev.survivalsCount + 1,
            endSanities: [...prev.endSanities, endSanity]
          };
          localStorage.setItem("ma_wara_tabia_game_stats", JSON.stringify(newStats));
          return newStats;
        });
      }
    } catch (err: any) {
      setAiStoryError(err.message || "فشل متابعة الأسطورة بالذكاء الاصطناعي.");
    } finally {
      setAiStoryLoading(false);
    }
  };

  // Resources Management - AI Generator
  const smokeCigaretteAi = () => {
    if (aiStoryStats.health <= 15) {
      setAiSmokeMessage("قلبي يؤلمني بشدة.. الطبيب (الذي هو أنا) يمنعني من التدخين في هذه الحالة السريرية الحرجة!");
      return;
    }

    const quotes = [
      "نفثة واحدة من سيجارة كليوباترا العتيقة كفيلة بتهدئة خلايا عقلي المتوترة، حتى لو تذمّر الشريان التاجي كعادته. (+20 عقلاً | -10 قلباً)",
      "التدخين يقتل ببطء.. لكني لست متسرعاً على أي حال. على الأقل استعدت بعض هدوئي التحليلي. (+20 عقلاً | -10 قلباً)",
      "سجائر كليوباترا الرخيصة تعيد تنظيم الكوابيس ببراعة لا تصدق! (+20 عقلاً | -10 قلباً)"
    ];

    setAiStoryStats(prev => ({
      health: Math.max(10, prev.health - 10),
      sanity: Math.min(100, prev.sanity + 20)
    }));

    setAiSmokeMessage(quotes[Math.floor(Math.random() * quotes.length)]);
    setFlash(true);
    setTimeout(() => setFlash(false), 200);
  };

  const drinkTeaAi = () => {
    const quotes = [
      "كوب من الشاي الساخن والمنقذ يعيد تنظيم دورتي الدموية المتعبة ويرمم خلايا جسدي وعقلي الضعيف. (+15 للقلب | +15 للعقل)",
      "رشفة واحدة كفيلة بإقناع عقلي بأن الكوابيس يمكن تفسيرها علمياً بعد غليان الماء. (+15 للقلب | +15 للعقل)",
      "الشاي هو المعادل الموضوعي الوحيد للعقلانية والتحليل في مواجهة الكوابيس والمساخيط. (+15 للقلب | +15 للعقل)"
    ];

    setAiStoryStats(prev => ({
      health: Math.min(100, prev.health + 15),
      sanity: Math.min(100, prev.sanity + 15)
    }));

    setAiSmokeMessage(quotes[Math.floor(Math.random() * quotes.length)]);
    setFlash(true);
    setTimeout(() => setFlash(false), 200);
  };

  const itemIcons: Record<string, any> = {
    "نظارة طبية": Glasses,
    "ساعة جيب": Watch,
    "شمعة": Flame,
    "سكين المطبخ": Sword,
    "تعويذة حماية": Shield,
    "نصيحة ماجي": Mail,
    "دعم ماجي": Sparkles,
    "مفتاح قديم": Key,
    "تميمة مباركة": Shield,
    "خريطة السراديب": Compass,
    "بطارية كشاف": Battery,
    "ثبات نفسي": Zap,
    "عينة غاز": Flame,
    "مذكرات والدي": BookOpen,
  };

  // Heart-attack game over check for Naddaha
  useEffect(() => {
    if (view === "play_naddaha" && gameState.health <= 10) {
      setGameState(prev => ({ ...prev, currentSceneId: "game_over_heart" }));
    }
  }, [gameState.health, view]);

  return (
    <motion.div 
      className="min-h-screen bg-black text-stone-200 font-serif selection:bg-stone-700 selection:text-white overflow-y-auto relative scrollbar-none" 
      dir="rtl"
      animate={shake ? {
        x: [0, -8, 8, -6, 6, -4, 4, -2, 2, 0],
        y: [0, 6, -6, 5, -5, 3, -3, 2, -2, 0]
      } : {}}
      transition={{ duration: 0.4, ease: "easeInOut" }}
    >
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1505635552518-3448ff116af3?q=80&w=1920&auto=format&fit=crop"
          alt="background"
          className="w-full h-full object-cover grayscale opacity-25 scale-105 pointer-events-none"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/90 via-black/95 to-black" />
        <div className="absolute inset-0 bg-radial-gradient(circle at center, transparent 0%, black 100%) opacity-85" />
      </div>

      {/* Grainy Texture Overlay */}
      <div className="absolute inset-0 pointer-events-none z-10 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />

      {/* Persistent App Header */}
      <header className="relative z-20 max-w-6xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-4 border-b border-stone-900/60 bg-stone-950/40 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-stone-900/80 rounded-xl border border-stone-800">
            <Ghost className="w-5 h-5 text-red-700" />
          </div>
          <div>
            <h1 className="text-lg md:text-xl font-bold font-serif tracking-tight text-stone-100 flex items-center gap-2">
              ما وراء الطبيعة
            </h1>
            <p className="text-[10px] font-mono opacity-50 tracking-wide text-stone-400">
              مغامرات الدكتور رفعت إسماعيل — الأرشيف الكامل
            </p>
          </div>
        </div>

        {/* Global Controls & Status */}
        <div className="flex flex-wrap items-center gap-3">
          {view !== "hub" && (
            <button 
              onClick={() => {
                setView("hub");
                setSmokeMessage("");
                setAiSmokeMessage("");
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-stone-900 hover:bg-stone-800 border border-stone-800 hover:border-stone-700 rounded-lg transition-all text-xs text-stone-300 font-serif"
            >
              <ChevronRight className="w-4 h-4" />
              <span>العودة للأرشيف</span>
            </button>
          )}

          <button 
            onClick={() => {
              setIsProfileOpen(true);
              setSmokeMessage("");
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-stone-900/50 hover:bg-stone-800/50 border border-stone-800 hover:border-stone-700 rounded-lg transition-all text-xs group"
            title="ملف الدكتور رفعت إسماعيل"
          >
            <User className="w-4 h-4 text-red-900 group-hover:text-red-700 transition-colors" />
            <span className="text-stone-300 group-hover:text-stone-100">ملف رفعت</span>
          </button>

          <button 
            onClick={() => setIsMapOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-stone-900/50 hover:bg-stone-800/50 border border-stone-800 hover:border-stone-700 rounded-lg transition-all text-xs group"
            title="خريطة المسار والقصة"
          >
            <Map className="w-4 h-4 text-amber-600 group-hover:text-amber-500 transition-colors" />
            <span className="text-stone-300 group-hover:text-stone-100">الخريطة</span>
          </button>

          <button 
            onClick={() => setIsMuted(!isMuted)}
            className="p-2 hover:bg-stone-900/50 rounded-full transition-colors group relative"
            title={isMuted ? "تشغيل الموسيقى" : "كتم الموسيقى"}
          >
            {isMuted ? (
              <VolumeX className="w-4.5 h-4.5 text-red-500/80 group-hover:text-red-400" />
            ) : (
              <Volume2 className="w-4.5 h-4.5 text-blue-500/80 group-hover:text-blue-400 animate-pulse" />
            )}
          </button>

          {view === "play_naddaha" && (
            <div className="flex items-center gap-2">
              <button 
                onClick={saveGame}
                className="p-2 hover:bg-stone-900/50 rounded-full transition-colors group"
                title="حفظ اللعبة"
              >
                <Save className="w-4.5 h-4.5 opacity-50 group-hover:opacity-100" />
              </button>
              <button 
                onClick={loadGame}
                className="p-2 hover:bg-stone-900/50 rounded-full transition-colors group"
                title="تحميل اللعبة"
              >
                <FolderOpen className="w-4.5 h-4.5 opacity-50 group-hover:opacity-100" />
              </button>
              <button 
                onClick={resetGame}
                className="p-2 hover:bg-stone-900/50 rounded-full transition-colors group"
                title="إعادة المحاولة"
              >
                <RotateCcw className="w-4.5 h-4.5 opacity-50 group-hover:opacity-100" />
              </button>
            </div>
          )}
        </div>
      </header>

      {/* VIEW 1: LANDING DASHBOARD (HUB) */}
      <AnimatePresence mode="wait">
        {view === "hub" && (
          <motion.main 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5 }}
            className="relative z-20 max-w-6xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Left Column: Profile Card, Quote, Survival Guide */}
            <div className="lg:col-span-5 space-y-6">
              {/* Refat Credentials & Quote Card */}
              <div className="bg-stone-950/80 border border-stone-900 rounded-2xl p-6 space-y-4 shadow-xl">
                <div className="flex items-start justify-between border-b border-stone-900 pb-3">
                  <div>
                    <h3 className="text-lg font-serif font-bold text-stone-100">د. رفعت إسماعيل</h3>
                    <p className="text-xs text-red-500 font-mono">أستاذ أمراض الدم السريري</p>
                  </div>
                  <span className="text-[10px] bg-red-950/40 text-red-400 px-2 py-1 rounded-md border border-red-900/20 font-mono">
                    شقة المنيل، القاهرة
                  </span>
                </div>
                
                <p className="text-sm text-stone-300 leading-relaxed italic pr-3 border-r-2 border-stone-800">
                  "أنا في الواقع أصلح لكل شيء عدا هذه المغامرات السخيفة.. طبيب عجوز، ضعيف القلب، مدخن شره، لا تفارقني النظارات الطبية السميكة وضيق التنفس الوجودي. فلماذا ينتهي بي المطاف دائماً في مواجهة مساخيط السبعينات؟"
                </p>
                <p className="text-[10px] text-stone-500 text-left font-serif">— ملف الذكريات الساخر</p>
              </div>

              {/* Survival Guide (دليل البقاء على قيد الحياة) */}
              <div className="bg-stone-950/80 border border-stone-900 rounded-2xl p-6 space-y-4 shadow-xl">
                <h4 className="text-sm font-serif font-bold text-amber-500 border-b border-stone-900 pb-2 flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-amber-600" />
                  <span>دليل البقاء على قيد الحياة والمؤشرات الحيوية</span>
                </h4>

                <div className="space-y-3.5">
                  {/* Indicator 1 */}
                  <div className="flex gap-3">
                    <div className="text-xl shrink-0 mt-0.5">❤️</div>
                    <div>
                      <h5 className="text-xs font-bold text-stone-200">عضلة القلب العتيقة (القلب)</h5>
                      <p className="text-[11px] text-stone-400 leading-relaxed">
                        احذر من الصدمات والجهد الشديد؛ فإذا نفد مؤشر القلب، تصيب رفعت نوبة قلبية تنهي المغامرة فوراً.
                      </p>
                    </div>
                  </div>

                  {/* Indicator 2 */}
                  <div className="flex gap-3">
                    <div className="text-xl shrink-0 mt-0.5">🧠</div>
                    <div>
                      <h5 className="text-xs font-bold text-stone-200">التماسك العصبي (العقل)</h5>
                      <p className="text-[11px] text-stone-400 leading-relaxed">
                        مواجهة الرعب والوحوش بلا تفسير علمي يسلبك عقلك الراجح لتدخل في هذيان مطلق.
                      </p>
                    </div>
                  </div>

                  {/* Indicator 3 */}
                  <div className="flex gap-3">
                    <div className="text-xl shrink-0 mt-0.5">🚬</div>
                    <div>
                      <h5 className="text-xs font-bold text-stone-200">السيجارة المهدئة (سجائر كليوباترا)</h5>
                      <p className="text-[11px] text-stone-400 leading-relaxed">
                        تدخين سجائر كليوباترا يرفع عقلك وتماسكك ببراعة شديدة (+20 عقلاً) ولكنه يضر بقلبك الواهن (-10 قلباً).
                      </p>
                    </div>
                  </div>

                  {/* Indicator 4 */}
                  <div className="flex gap-3">
                    <div className="text-xl shrink-0 mt-0.5">🍵</div>
                    <div>
                      <h5 className="text-xs font-bold text-stone-200">كوب الشاي المنقذ (شاي صعيدي)</h5>
                      <p className="text-[11px] text-stone-400 leading-relaxed">
                        شرب الشاي الساخن يرمم خلايا جسدك وعقلك الضعيف ويعيد سكينة العقلانية (+15 للقلب و+15 للعقل).
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* General Statistics Panel (لوحة الإحصائيات العامة) */}
              <div className="bg-stone-950/80 border border-stone-900 rounded-2xl p-6 space-y-4 shadow-xl">
                <h4 className="text-sm font-serif font-bold text-stone-100 border-b border-stone-900 pb-2 flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-red-500" />
                  <span>لوحة الإحصائيات العامة للأرشيف</span>
                </h4>

                <div className="grid grid-cols-1 gap-3.5 pt-1">
                  {/* Survival count */}
                  <div className="flex items-center justify-between p-3 bg-stone-900/40 rounded-xl border border-stone-800/60">
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 bg-emerald-950/40 text-emerald-400 rounded-lg border border-emerald-900/30">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <span className="text-xs text-stone-300">عدد مرات النجاة</span>
                    </div>
                    <span className="text-sm font-bold font-mono text-emerald-400">{stats.survivalsCount}</span>
                  </div>

                  {/* Average end sanity */}
                  <div className="flex items-center justify-between p-3 bg-stone-900/40 rounded-xl border border-stone-800/60">
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 bg-indigo-950/40 text-indigo-400 rounded-lg border border-indigo-900/30">
                        <Brain className="w-4 h-4" />
                      </div>
                      <span className="text-xs text-stone-300">متوسط نسبة العقل عند النهاية</span>
                    </div>
                    <span className="text-sm font-bold font-mono text-indigo-400">
                      {stats.endSanities.length > 0 ? `${Math.round(stats.endSanities.reduce((a, b) => a + b, 0) / stats.endSanities.length)}%` : "0%"}
                    </span>
                  </div>

                  {/* Most visited region */}
                  <div className="flex flex-col gap-2 p-3 bg-stone-900/40 rounded-xl border border-stone-800/60">
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center gap-2.5">
                        <div className="p-1.5 bg-amber-950/40 text-amber-500 rounded-lg border border-amber-900/30">
                          <MapPin className="w-4 h-4" />
                        </div>
                        <span className="text-xs text-stone-300">أكثر المناطق زيارةً</span>
                      </div>
                    </div>
                    <span className="text-xs font-serif text-amber-400 font-bold self-start mr-8 mt-1">
                      {(() => {
                        if (!stats.visitedRegions || Object.keys(stats.visitedRegions).length === 0) {
                          return "لا توجد زيارات مسجلة بعد";
                        }
                        let maxVisits = 0;
                        let mostVisited = "";
                        for (const [region, visits] of Object.entries(stats.visitedRegions)) {
                          if (visits > maxVisits) {
                            maxVisits = visits;
                            mostVisited = region;
                          }
                        }
                        return `${mostVisited} (${maxVisits} ${maxVisits === 1 ? 'زيارة' : maxVisits === 2 ? 'زيارتان' : 'زيارات'})`;
                      })()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Imagen AI Photo Album Card (معرض صور إيماجين) */}
              <div className="bg-stone-950/80 border border-stone-900 rounded-2xl p-6 space-y-4 shadow-xl">
                <div className="flex justify-between items-center border-b border-stone-900 pb-2">
                  <h4 className="text-sm font-serif font-bold text-stone-100 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
                    <span>ألبوم لقطات الذاكرة البصرية (Imagen AI)</span>
                  </h4>
                  <span className="text-xs font-mono text-amber-500 font-bold bg-amber-950/20 px-2 py-0.5 rounded">
                    {unlockedGallery.length} / {Object.values(GALLERY_ITEMS).filter(item => !item.id.startsWith("ai_") || item.id === "ai_mystery").length} لقطات
                  </span>
                </div>

                <p className="text-xs text-stone-400 leading-relaxed font-serif">
                  تتجسد ذكريات د. رفعت إسماعيل في لقطات سينمائية تحاكي أجواء السبعينات والسينما الماورائية المظلمة، تنكشف تلقائياً عند زيارتك لمختلف الأماكن والشخصيات. اضغط على أي صورة لتكبيرها وقراءة التفاصيل!
                </p>

                {/* Grid of some unlocked/locked mini thumbnails */}
                <div className="grid grid-cols-5 gap-2 pt-1">
                  {Object.values(GALLERY_ITEMS).filter(item => !item.id.startsWith("ai_") || item.id === "ai_mystery").map((item) => {
                    const isUnlocked = unlockedGallery.includes(item.id);
                    return (
                      <div 
                        key={item.id}
                        onClick={() => {
                          if (isUnlocked) {
                            setHubSelectedGalleryItem(item);
                          }
                        }}
                        className={cn(
                          "relative aspect-square rounded-lg overflow-hidden border bg-stone-900/20 transition-all duration-300",
                          isUnlocked ? "border-stone-800 hover:border-amber-900 cursor-pointer scale-100 hover:scale-105" : "border-stone-950 opacity-40 select-none"
                        )}
                        title={isUnlocked ? item.title : "لقطة غامضة مقيدة بالظلام - ابحث عن مسارها"}
                      >
                        {isUnlocked ? (
                          <>
                            <img 
                              src={item.imageUrl} 
                              alt={item.title} 
                              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-black/10 hover:bg-transparent transition-colors" />
                          </>
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-black/50 text-stone-700">
                            <Lock className="w-4 h-4" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Diary, Cases, AI Generator */}
            <div className="lg:col-span-7 space-y-6">
              {/* Interactive Diary (دفتر مذكرات رفعت إسماعيل) */}
              <div className="bg-stone-950/80 border border-stone-900 rounded-2xl p-6 space-y-4 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 p-4 opacity-[0.03]">
                  <BookOpen className="w-32 h-32 text-stone-400" />
                </div>

                <div className="flex justify-between items-center border-b border-stone-900 pb-2">
                  <h4 className="text-sm font-serif font-bold text-amber-500 flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-amber-600" />
                    <span>دفتر مذكرات رفعت إسماعيل</span>
                  </h4>
                  <span className="text-xs font-mono text-stone-400 bg-stone-900 px-2 py-0.5 rounded border border-stone-800">
                    إجمالي الاكتشافات: {completedAdventures.length} مذكرات مسجلة
                  </span>
                </div>

                <p className="text-xs text-stone-400 leading-relaxed">
                  مذكرات تفاعلية تسجل تلقائياً أهم الأحداث، وأوصاف الكيانات الخارقة (كالنداهة والمومياء والجاثوم)، والقرائن المكتشفة بأسلوب دكتور رفعت الساخر المتشكك.
                </p>

                {completedAdventures.length === 0 ? (
                  <div className="p-4 bg-stone-900/20 border border-stone-900 border-dashed rounded-xl text-center">
                    <p className="text-xs text-stone-500 italic">لا توجد مذكرات مسجلة بعد.. باشر التحقيق في الملفات أدناه لتسجيل أولى مغامراتك!</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {completedAdventures.map((adv, idx) => (
                      <div key={idx} className="p-3 bg-stone-900/40 border border-stone-800 rounded-xl flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <div>
                          <p className="text-xs font-serif font-bold text-stone-200">{adv}</p>
                          <p className="text-[10px] text-stone-500 italic">تم النجاة والتوثيق بنجاح</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Investigation Files (الملفات المتاحة للتحقيق والبحث) */}
              <div className="space-y-4">
                <h4 className="text-sm font-serif font-bold text-stone-300 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-stone-500" />
                  <span>الملفات المتاحة للتحقيق والبحث الميداني</span>
                </h4>

                <div className="grid gap-4">
                  {/* Case 1: Naddaha */}
                  <div className="bg-stone-950/80 border border-stone-900 rounded-2xl p-5 hover:border-stone-800 transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-lg group">
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 bg-red-950/60 text-red-400 text-[9px] font-mono rounded border border-red-900/30">خطر مرتفع</span>
                        <h5 className="text-sm font-bold font-serif text-stone-100 group-hover:text-amber-500 transition-colors">أسطورة النداهة</h5>
                      </div>
                      <p className="text-xs text-stone-400 leading-relaxed">
                        صوت أنثوي عذب ينادي اسمك من حقول كفر علوان المظلمة والمكسوة بالضباب الكثيف.. هل ستستسلم لسحرها؟
                      </p>
                      <span className="text-[10px] text-stone-500 font-mono block">الموقع: كفر علوان، الشرقية</span>
                    </div>
                    <button 
                      onClick={() => {
                        resetGame();
                        setView("play_naddaha");
                      }}
                      className="w-full md:w-auto px-4 py-2 bg-stone-900 hover:bg-amber-950/30 text-stone-200 hover:text-amber-500 border border-stone-800 hover:border-amber-900/60 rounded-xl transition-all text-xs font-serif shrink-0 cursor-pointer"
                    >
                      بدء التحقيق 🔍
                    </button>
                  </div>

                  {/* Case 2: Mummy */}
                  <div className="bg-stone-950/80 border border-stone-900 rounded-2xl p-5 hover:border-stone-800 transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-lg group">
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 bg-amber-950/60 text-amber-400 text-[9px] font-mono rounded border border-amber-900/30">خطر متوسط</span>
                        <span className="px-2 py-0.5 bg-purple-950/60 text-purple-400 text-[9px] font-mono rounded border border-purple-900/30">✦ ذكاء اصطناعي</span>
                        <h5 className="text-sm font-bold font-serif text-stone-100 group-hover:text-amber-500 transition-colors">أسطورة المومياء</h5>
                      </div>
                      <p className="text-xs text-stone-400 leading-relaxed">
                        دهاليز مقبرة فرعونية مفقودة تحت رمال سقارة، وتابوت حجري مريب مغطى بالطلاء الأسود ولعنة الدم القديمة.
                      </p>
                      <span className="text-[10px] text-stone-500 font-mono block">الموقع: سقارة، الجيزة</span>
                    </div>
                    <button 
                      onClick={() => startAiStory("أسطورة المومياء في دهاليز سقارة القديمة وتأثير غاز الهلوسة المنبعث من التابوت الأسود المغطى بلعنة الدم")}
                      className="w-full md:w-auto px-4 py-2 bg-stone-900 hover:bg-amber-950/30 text-stone-200 hover:text-amber-500 border border-stone-800 hover:border-amber-900/60 rounded-xl transition-all text-xs font-serif shrink-0 cursor-pointer"
                    >
                      استكشاف بالذكاء الاصطناعي ✦
                    </button>
                  </div>

                  {/* Case 3: Jathoum */}
                  <div className="bg-stone-950/80 border border-stone-900 rounded-2xl p-5 hover:border-stone-800 transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-lg group">
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 bg-indigo-950/60 text-indigo-400 text-[9px] font-mono rounded border border-indigo-900/30">رعب نفسي</span>
                        <span className="px-2 py-0.5 bg-purple-950/60 text-purple-400 text-[9px] font-mono rounded border border-purple-900/30">✦ ذكاء اصطناعي</span>
                        <h5 className="text-sm font-bold font-serif text-stone-100 group-hover:text-amber-500 transition-colors">أسطورة الجاثوم</h5>
                      </div>
                      <p className="text-xs text-stone-400 leading-relaxed">
                        شلل كامل يصيب أطرافك وأنت نائم في غرفتك بالمنيل، وهناك طيف مظلم يجلس على صدرك يسلبك النفس.
                      </p>
                      <span className="text-[10px] text-stone-500 font-mono block">الموقع: شقة المنيل، القاهرة</span>
                    </div>
                    <button 
                      onClick={() => startAiStory("شلل النوم وأسطورة الجاثوم المخيفة في شقة المنيل، وطيف أسود مريب يجلس على صدر رفعت إسماعيل ويسلبه هدوءه الطبيعي")}
                      className="w-full md:w-auto px-4 py-2 bg-stone-900 hover:bg-amber-950/30 text-stone-200 hover:text-amber-500 border border-stone-800 hover:border-amber-900/60 rounded-xl transition-all text-xs font-serif shrink-0 cursor-pointer"
                    >
                      استكشاف بالذكاء الاصطناعي ✦
                    </button>
                  </div>
                </div>
              </div>

              {/* AI Legend Creator Form (توليد أسطورة مخصصة بالذكاء الاصطناعي) */}
              <div className="bg-gradient-to-br from-stone-950 to-stone-900 border border-stone-800/80 rounded-2xl p-6 space-y-4 shadow-xl">
                <div className="flex items-center gap-2">
                  <div className="p-1 px-1.5 bg-amber-950/20 text-amber-500 rounded border border-amber-900/30">
                    <Sparkles className="w-4 h-4 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="text-sm font-serif font-bold text-stone-100">توليد أسطورة مخصصة بالذكاء الاصطناعي (Gemini AI)</h4>
                    <p className="text-[10px] text-stone-400">ابتكر فصولاً جديدة بأسلوب العظيم أحمد خالد توفيق الساخر!</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <textarea 
                    value={customPrompt}
                    onChange={(e) => setCustomPrompt(e.target.value)}
                    placeholder="مثال: شبح غامض يسير في محطة قطار بنها، شيطان مرعب يبحث عن كتاب نادر مفقود، فيلا قديمة ملعونة بالمعادي..."
                    rows={3}
                    className="w-full p-3.5 bg-black/60 border border-stone-800 rounded-xl text-xs text-stone-200 placeholder:text-stone-600 focus:outline-none focus:border-amber-900/60 focus:ring-1 focus:ring-amber-900/30 leading-relaxed text-right"
                    dir="rtl"
                  />
                  
                  {/* Recommended Novels for Adaptation */}
                  <div className="space-y-2 pt-1">
                    <span className="text-[10px] text-stone-400 font-serif block">أبرز روايات السلسلة الموصى باقتباسها (اضغط لتجهيز الأسطورة فوراً):</span>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        {
                          name: "أسطورة البيت (#12)",
                          prompt: "تحقيق مشوق في منزل غامض ومسكون بالمعادي مليء بالأسرار والتحف المسكونة، جدرانه تتحرك ونوافذه تئن، د. رفعت يقتفي الآثار برعب ساخر",
                          desc: "المنزل المسكون والتحقيق"
                        },
                        {
                          name: "أسطورة بو (#19)",
                          prompt: "تحقيق غامض ومرعب في كابوس مغلف بأجواء قاتمة مستوحاة من عوالم أديب الرعب إدغار آلان بو، د. رفعت يحاول تفسير الجريمة تفسيراً علمياً وعقلياً ومواجهة الغراب الأسود مريب المظهر",
                          desc: "التحقيق والغموض الكلاسيكي"
                        },
                        {
                          name: "المتحف الأسود",
                          prompt: "زيارة كلاسيكية إلى المتحف الأسود الغامض الممتلئ بالتحف والقطع الأثرية الملعونة التي تبث الرعب، حيث ينبعث الخبث من كل زاوية عتيقة وتستيقظ الغرائب الماورائية",
                          desc: "القطع الملعونة والغموض"
                        },
                        {
                          name: "أسطورة فرانكنشتاين",
                          prompt: "تجربة علمية مجنونة ومحاولة معاصرة لإحياء الموتى مستوحاة من تجربة فرانكنشتاين، د. رفعت يحلل الكيان الساخر ويحارب الغطرسة العلمية المارقة في مختبر سري قديم",
                          desc: "التجارب العلمية والمساخيط"
                        },
                        {
                          name: "أسطورة رونيل السوداء",
                          prompt: "رعب نفسي مكثف وقاتم في قصر معزول بإنكلترا محاطاً بالضباب الكثيف والبرد القارس، وعائلة غامضة تخفي لعنة 'رونيل السوداء' المرعبة وأرواحها الهائمة",
                          desc: "القصر المعزول والرعب النفسي"
                        },
                        {
                          name: "أسطورة حامل الضياء",
                          prompt: "ملحمة درامية وصراع مصيري خارق للعادة مع قوى الشر العظمى وحامل الضياء لوسيفر، د. رفعت وحيداً يستجمع تماسك قلبه الواهن للتصدي للكابوس الأكبر بأدواته المتواضعة",
                          desc: "النهاية الملحمية والصراع الأزلي"
                        }
                      ].map((preset, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => setCustomPrompt(preset.prompt)}
                          className={cn(
                            "p-2 bg-stone-900/40 hover:bg-amber-950/20 border text-right rounded-xl transition-all flex flex-col gap-0.5 cursor-pointer",
                            customPrompt === preset.prompt ? "border-amber-600 bg-amber-950/25" : "border-stone-850 hover:border-stone-800"
                          )}
                        >
                          <span className="text-[11px] font-bold font-serif text-stone-200">{preset.name}</span>
                          <span className="text-[9px] text-stone-500 font-serif italic">{preset.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <button 
                    onClick={() => startAiStory(customPrompt)}
                    disabled={aiStoryLoading}
                    className="w-full py-3 bg-amber-950/20 hover:bg-amber-950/40 border border-amber-900/30 hover:border-amber-700/60 text-amber-500 hover:text-amber-400 rounded-xl font-serif text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer disabled:opacity-50"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>صياغة أسطورتي التفاعلية ومواجهتها بالذكاء الاصطناعي</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.main>
        )}
      </AnimatePresence>

      {/* VIEW 2: PLAYABLE PRESET STORY (NADDAHA) */}
      <AnimatePresence mode="wait">
        {view === "play_naddaha" && (
          <motion.main 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-20 flex flex-col items-center justify-center min-h-[calc(100vh-120px)] px-6 py-8"
          >
            <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Game controls and story */}
              <div className="lg:col-span-8 space-y-6">
              
              {/* Active Survival Resource Bars */}
              <div className="bg-stone-950/80 border border-stone-900 rounded-xl p-4 flex justify-between items-center gap-4">
                {/* Heart */}
                <div className="flex-1 flex items-center gap-2.5">
                  <Heart className={cn("w-4.5 h-4.5 text-red-900 shrink-0", gameState.health < 30 && "animate-pulse")} />
                  <div className="flex-1 h-2 bg-stone-900 rounded-full border border-stone-800 overflow-hidden">
                    <motion.div 
                      className="h-full bg-red-900"
                      initial={{ width: "100%" }}
                      animate={{ width: `${gameState.health}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-mono text-stone-400">القلب: {gameState.health}%</span>
                </div>

                {/* Sanity */}
                <div className="flex-1 flex items-center gap-2.5">
                  <Brain className="w-4.5 h-4.5 text-blue-900 shrink-0" />
                  <div className="flex-1 h-2 bg-stone-900 rounded-full border border-stone-800 overflow-hidden">
                    <motion.div 
                      className="h-full bg-blue-900"
                      initial={{ width: "100%" }}
                      animate={{ width: `${gameState.sanity}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-mono text-stone-400">العقل: {gameState.sanity}%</span>
                </div>
              </div>

              {/* Active Survival Quick Actions */}
              {currentScene.choices.length > 0 && gameState.currentSceneId !== "game_over_heart" && (
                <div className="flex justify-center gap-4">
                  {/* Smoke Cleopatra */}
                  <button 
                    onClick={smokeCigarette}
                    className="flex-1 max-w-[200px] py-2 px-3 bg-stone-950/80 hover:bg-stone-900/80 border border-stone-800 rounded-xl text-[11px] font-serif flex items-center justify-center gap-1.5 transition-all text-stone-300 hover:text-stone-100 cursor-pointer"
                  >
                    <span>🚬 أنفث سيجارة كليوباترا</span>
                  </button>

                  {/* Drink hot tea */}
                  <button 
                    onClick={drinkTea}
                    className="flex-1 max-w-[200px] py-2 px-3 bg-stone-950/80 hover:bg-stone-900/80 border border-stone-800 rounded-xl text-[11px] font-serif flex items-center justify-center gap-1.5 transition-all text-stone-300 hover:text-stone-100 cursor-pointer"
                  >
                    <span>🍵 أرتشف كوب شاي منقذ</span>
                  </button>
                </div>
              )}

              {/* Refat Smoke/Tea message feedback */}
              <AnimatePresence>
                {smokeMessage && (
                  <motion.div 
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-3 bg-stone-900/60 border border-stone-800 rounded-xl text-center text-xs text-stone-300 italic"
                  >
                    {smokeMessage}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Core Narrative Box */}
              <div className="bg-stone-950/80 backdrop-blur-sm border border-stone-900/60 p-8 md:p-11 rounded-2xl shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-[0.03]">
                  <Ghost className="w-14 h-14" />
                </div>

                <div className="min-h-[140px] mb-10 text-right">
                  <p className="text-lg md:text-xl leading-relaxed text-stone-300 italic whitespace-pre-wrap">
                    {displayedText}
                    {isTyping && <span className="inline-block w-1 h-5 bg-stone-500 animate-pulse mr-1" />}
                  </p>
                </div>

                {/* Choices rendering */}
                <div className="grid gap-3 text-right">
                  {currentScene.choices.map((choice, idx) => (
                    <motion.button
                      key={idx}
                      initial={{ x: -15, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.2 + idx * 0.08 }}
                      onClick={() => handleChoice(choice)}
                      className="group flex items-center justify-between p-4 rounded-xl border border-stone-900 hover:border-stone-700 bg-stone-950/40 hover:bg-stone-900/40 transition-all cursor-pointer text-right"
                    >
                      <span className="text-xs md:text-sm text-stone-400 group-hover:text-stone-100 font-serif">
                        {choice.text}
                      </span>
                      <ChevronLeft className="w-4 h-4 text-stone-500 group-hover:text-stone-200 transition-transform group-hover:-translate-x-1" />
                    </motion.button>
                  ))}
                </div>

                {/* Hint Button & Logic */}
                {gameState.sanity <= 50 && currentScene.choices.length > 0 && gameState.currentSceneId !== "game_over_heart" && (
                  <div className="mt-8 pt-6 border-t border-stone-900/40 flex flex-col items-center">
                    {!showHint ? (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setShowHint(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-amber-950/20 hover:bg-amber-950/40 border border-amber-900/40 hover:border-amber-700/60 rounded-xl text-amber-500 hover:text-amber-400 transition-all text-xs font-serif shadow-md cursor-pointer"
                      >
                        <Sparkles className="w-4 h-4 text-amber-600 animate-pulse" />
                        <span>استشارة عقل د. رفعت المنطقي (تلميح)</span>
                      </motion.button>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 bg-stone-900/30 border border-amber-900/20 rounded-xl w-full text-right space-y-2 relative"
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-mono text-amber-500 font-bold flex items-center gap-1">
                            <Brain className="w-3.5 h-3.5 text-amber-600" />
                            المنطق التحليلي للدكتور رفعت:
                          </span>
                          <button
                            onClick={() => setShowHint(false)}
                            className="text-stone-500 hover:text-stone-300 text-[10px] underline cursor-pointer"
                          >
                            إخفاء التلميح
                          </button>
                        </div>
                        <p className="text-xs text-stone-300 leading-relaxed italic pr-2 border-r-2 border-amber-900/40">
                          "{getSceneHint(gameState.currentSceneId)}"
                        </p>
                      </motion.div>
                    )}
                  </div>
                )}
              </div>

              {/* Status footer inside gameplay */}
              <div className="flex justify-between items-center text-[10px] font-mono text-stone-500 px-2">
                <span className="flex items-center gap-1">
                  <BookOpen className="w-3 h-3 text-stone-600" />
                  <span>{getSceneMetadata(gameState.currentSceneId, currentScene).chapter}</span>
                </span>
                <span>الخطوات المقطوعة: {gameState.history.length}</span>
              </div>
            </div>

            {/* Right Column: Visual Gallery of the Chapter */}
            <div className="lg:col-span-4">
              <VisualGallery 
                currentSceneId={gameState.currentSceneId} 
                unlockedIds={unlockedGallery}
              />
            </div>
          </div>
        </motion.main>
      )}
    </AnimatePresence>

      {/* VIEW 3: PLAYABLE AI STORY (GEMINI DYNAMIC GENERATOR) */}
      <AnimatePresence mode="wait">
        {view === "play_ai" && (
          <motion.main 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-20 flex flex-col items-center justify-center min-h-[calc(100vh-120px)] px-6 py-8"
          >
            {aiStoryLoading && !aiStoryData ? (
              /* Spooky Interactive AI Loading State */
              <div className="max-w-md w-full text-center space-y-6 bg-stone-950/80 border border-stone-900 p-8 rounded-2xl shadow-2xl">
                <div className="relative w-16 h-16 mx-auto flex items-center justify-center">
                  <div className="absolute inset-0 border-2 border-amber-900/30 rounded-full animate-ping" />
                  <Sparkles className="w-7 h-7 text-amber-500 animate-pulse" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-base font-serif font-bold text-stone-100">يرتب جيميناي مذكرات رفعت...</h3>
                  <p className="text-xs text-stone-400 font-mono">يصيغ فصول الرعب بأسلوب الكاتب د. أحمد خالد توفيق الساخر</p>
                </div>

                <div className="p-4 bg-black/40 border border-stone-900 rounded-xl">
                  <p className="text-xs text-stone-500 italic leading-relaxed">
                    "{currentSpookyQuote}"
                  </p>
                </div>
              </div>
            ) : aiStoryError ? (
              /* AI Error State */
              <div className="max-w-md w-full text-center space-y-4 bg-stone-950/80 border border-stone-900 p-8 rounded-2xl shadow-2xl">
                <Skull className="w-10 h-10 text-red-700 mx-auto" />
                <h3 className="text-sm font-serif font-bold text-stone-100">حدث خطأ خارق للعادة</h3>
                <p className="text-xs text-stone-400 leading-relaxed">{aiStoryError}</p>
                <button 
                  onClick={() => setView("hub")}
                  className="px-4 py-2 bg-stone-900 hover:bg-stone-800 border border-stone-800 rounded-xl text-xs font-serif text-stone-200 cursor-pointer"
                >
                  العودة للأرشيف
                </button>
              </div>
            ) : aiStoryStats.health <= 0 || aiStoryStats.sanity <= 0 ? (
              /* AI Story Game Over */
              <div className="max-w-md w-full text-center space-y-5 bg-stone-950/90 border border-red-950 rounded-2xl p-8 shadow-2xl">
                <Skull className="w-12 h-12 text-red-800 mx-auto animate-bounce" />
                <h3 className="text-lg font-serif font-bold text-stone-100">انتهت الأسطورة المخصصة بمصير أسود</h3>
                <p className="text-xs text-stone-400 leading-relaxed">
                  {aiStoryStats.health <= 0 
                    ? "سقط د. رفعت أرضاً ممسكاً بقلبه الصغير الواهن.. لقد استسلمت عضلة قلبه العتيقة للضغط الشديد والصدمة المفاجئة."
                    : "انهارت سكينة د. رفعت العقلية والتحليلية كلياً، ليدخل في حالة هذيان مطلق من شدة الرعب والظلال الغامضة."
                  }
                </p>
                <div className="flex gap-3 justify-center">
                  <button 
                    onClick={() => startAiStory(customPrompt)}
                    className="px-4 py-2 bg-red-950/30 hover:bg-red-950/50 border border-red-900 text-red-400 rounded-xl text-xs font-serif cursor-pointer"
                  >
                    إعادة المحاولة 🔄
                  </button>
                  <button 
                    onClick={() => setView("hub")}
                    className="px-4 py-2 bg-stone-900 hover:bg-stone-800 border border-stone-800 text-stone-300 rounded-xl text-xs font-serif cursor-pointer"
                  >
                    العودة للأرشيف
                  </button>
                </div>
              </div>
            ) : (
              /* AI Story Interface */
              <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Column: Game controls and story */}
                <div className="lg:col-span-8 space-y-6">
                
                {/* AI Story Survival Bars */}
                <div className="bg-stone-950/80 border border-stone-900 rounded-xl p-4 flex justify-between items-center gap-4">
                  {/* Heart */}
                  <div className="flex-1 flex items-center gap-2.5">
                    <Heart className={cn("w-4.5 h-4.5 text-red-900 shrink-0", aiStoryStats.health < 30 && "animate-pulse")} />
                    <div className="flex-1 h-2 bg-stone-900 rounded-full border border-stone-800 overflow-hidden">
                      <motion.div 
                        className="h-full bg-red-900"
                        initial={{ width: "100%" }}
                        animate={{ width: `${aiStoryStats.health}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-mono text-stone-400">القلب: {aiStoryStats.health}%</span>
                  </div>

                  {/* Sanity */}
                  <div className="flex-1 flex items-center gap-2.5">
                    <Brain className="w-4.5 h-4.5 text-blue-900 shrink-0" />
                    <div className="flex-1 h-2 bg-stone-900 rounded-full border border-stone-800 overflow-hidden">
                      <motion.div 
                        className="h-full bg-blue-900"
                        initial={{ width: "100%" }}
                        animate={{ width: `${aiStoryStats.sanity}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-mono text-stone-400">العقل: {aiStoryStats.sanity}%</span>
                  </div>
                </div>

                {/* AI Survival Actions */}
                {!aiStoryData?.isEnding && !aiStoryLoading && (
                  <div className="flex justify-center gap-4">
                    <button 
                      onClick={smokeCigaretteAi}
                      className="flex-1 max-w-[200px] py-2 px-3 bg-stone-950/80 hover:bg-stone-900/80 border border-stone-800 rounded-xl text-[11px] font-serif flex items-center justify-center gap-1.5 transition-all text-stone-300 hover:text-stone-100 cursor-pointer"
                    >
                      <span>🚬 أنفث سيجارة كلياباترا</span>
                    </button>

                    <button 
                      onClick={drinkTeaAi}
                      className="flex-1 max-w-[200px] py-2 px-3 bg-stone-950/80 hover:bg-stone-900/80 border border-stone-800 rounded-xl text-[11px] font-serif flex items-center justify-center gap-1.5 transition-all text-stone-300 hover:text-stone-100 cursor-pointer"
                    >
                      <span>🍵 أرتشف كوب شاي منقذ</span>
                    </button>
                  </div>
                )}

                {/* AI Smoking/Tea Feedbacks */}
                <AnimatePresence>
                  {aiSmokeMessage && (
                    <motion.div 
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="p-3 bg-stone-900/60 border border-stone-800 rounded-xl text-center text-xs text-stone-300 italic"
                    >
                      {aiSmokeMessage}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* AI Narrative Card (styled like old paper) */}
                <div className="bg-stone-950/85 border border-amber-900/10 p-8 md:p-11 rounded-2xl shadow-2xl relative overflow-hidden ring-1 ring-stone-900">
                  <div className="absolute top-0 right-0 p-4 opacity-[0.03] pointer-events-none">
                    <Sparkles className="w-16 h-16 text-amber-500" />
                  </div>

                  {/* Generated Title */}
                  <div className="text-center border-b border-stone-900 pb-3 mb-6">
                    <span className="text-[9px] uppercase tracking-wider text-amber-600 font-mono">مغامرة تفاعلية مولدة بـ جيميناي</span>
                    <h2 className="text-base font-bold font-serif text-stone-100 mt-1">{aiStoryData?.title || "أسطورة مجهولة"}</h2>
                  </div>

                  <div className="min-h-[140px] mb-8 text-right relative">
                    {aiStoryLoading ? (
                      /* Intermediate loader when fetching choice */
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-stone-950/90 gap-3 z-10 rounded-xl">
                        <Sparkles className="w-6 h-6 text-amber-500 animate-spin" />
                        <p className="text-xs text-stone-400">يدون رفعت مغامرته الجديدة...</p>
                      </div>
                    ) : null}
                    
                    <p className="text-base md:text-lg leading-relaxed text-stone-300 italic whitespace-pre-wrap">
                      {aiStoryData?.text}
                    </p>
                  </div>

                  {/* AI Generated Choices / Back to hub on Ending */}
                  {aiStoryData?.isEnding ? (
                    <div className="p-5 bg-stone-900/40 border border-stone-800 rounded-xl text-center space-y-4">
                      <div className="inline-block p-1.5 px-3 bg-emerald-950/40 text-emerald-400 text-xs rounded border border-emerald-900/30">
                        ✨ تم توثيق الأسطورة بنجاح في مذكراتي
                      </div>
                      <p className="text-xs text-stone-400 leading-relaxed italic">
                        "{aiStoryData.journalEntry}"
                      </p>
                      <button 
                        onClick={() => setView("hub")}
                        className="px-6 py-2.5 bg-amber-950/30 hover:bg-amber-950/50 border border-amber-900 text-amber-400 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer"
                      >
                        العودة للأرشيف الكامل 📚
                      </button>
                    </div>
                  ) : (
                    <div className="grid gap-3 text-right">
                      {aiStoryData?.choices?.map((choice: any, idx: number) => (
                        <button
                          key={idx}
                          disabled={aiStoryLoading}
                          onClick={() => chooseAiChoice(choice)}
                          className="group flex items-center justify-between p-4 rounded-xl border border-stone-900 hover:border-stone-700 bg-stone-950/40 hover:bg-stone-900/40 transition-all cursor-pointer text-right disabled:opacity-50"
                        >
                          <span className="text-xs md:text-sm text-stone-400 group-hover:text-stone-100 font-serif">
                            {choice.text}
                          </span>
                          <ChevronLeft className="w-4 h-4 text-stone-500 group-hover:text-stone-200 transition-transform group-hover:-translate-x-1" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* AI story tracker */}
                <div className="flex justify-between items-center text-[10px] font-mono text-stone-500 px-2">
                  <span>الأسطورة: {customPrompt.substring(0, 30)}...</span>
                  <span>الخطوات المقطوعة: {aiStoryHistory.length}</span>
                </div>
              </div>

              {/* Right Column: Visual Gallery of the Chapter */}
              <div className="lg:col-span-4">
                <VisualGallery 
                  currentSceneId="play_ai" 
                  sceneText={aiStoryData?.text}
                  sceneTitle={aiStoryData?.title}
                  unlockedIds={unlockedGallery}
                  isAiStory={true}
                />
              </div>
            </div>
          )}
          </motion.main>
        )}
      </AnimatePresence>

      {/* Visualizer Effects & Vignette */}
      <div className="fixed bottom-0 left-0 right-0 h-1 flex items-end gap-0.5 px-1 opacity-25">
        {Array.from({ length: 100 }).map((_, i) => (
          <motion.div
            key={i}
            className="flex-1 bg-stone-600"
            animate={{ height: [2, Math.random() * 20 + 2, 2] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.05 }}
          />
        ))}
      </div>

      <div className="fixed inset-0 pointer-events-none shadow-[inset_0_0_150px_rgba(0,0,0,0.9)] z-30" />

      {/* Damaging / Flash Overlays */}
      <AnimatePresence>
        {flash && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-red-900/40 pointer-events-none z-50 mix-blend-color-burn"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {Math.min(gameState.health, gameState.sanity) <= 30 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.15, 0.4, 0.15] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_30%,rgba(153,27,27,0.45)_100%)] z-40"
          />
        )}
      </AnimatePresence>

      {/* MAP MODAL */}
      <AnimatePresence>
        {isMapOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative max-w-4xl w-full max-h-[90vh] bg-stone-950 border border-stone-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-right"
              dir="rtl"
            >
              <div className="flex justify-between items-center px-6 py-4 border-b border-stone-900 bg-stone-900/40">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-amber-950/20 rounded-lg border border-amber-900/30">
                    <Map className="w-5 h-5 text-amber-600 animate-pulse" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold font-serif text-amber-500">خارطة الرحلة والمسار المقطوع</h2>
                    <p className="text-xs text-stone-400 font-mono">تتبع اختيارات وأسفار الدكتور رفعت إسماعيل</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsMapOpen(false)}
                  className="p-1.5 hover:bg-stone-900 rounded-lg transition-colors group cursor-pointer"
                  aria-label="إغلاق"
                >
                  <X className="w-5 h-5 text-stone-400 group-hover:text-stone-100" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-stone-900/40 border border-stone-900 rounded-xl space-y-2">
                    <span className="text-[10px] uppercase tracking-wider text-stone-500 font-mono block">الفصول المكتملة</span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-stone-100">
                        {(() => {
                          const path = [...gameState.history, gameState.currentSceneId];
                          const visitedChapters = new Set(path.map(id => getSceneMetadata(id, SCENES[id]).chapterNum));
                          const currentSceneMetadata = getSceneMetadata(gameState.currentSceneId, currentScene);
                          const currentChapterNum = currentSceneMetadata.chapterNum;
                          const isGameOver = currentScene.choices.length === 0;

                          let completedCount = 0;
                          [1, 2, 3, 4].forEach(num => {
                            if (visitedChapters.has(num)) {
                              if (currentChapterNum > num || isGameOver) {
                                completedCount++;
                              }
                            } else if (currentChapterNum > num) {
                              completedCount++;
                            }
                          });
                          return `${completedCount} / 4`;
                        })()}
                      </span>
                      <span className="text-xs text-stone-400">فصول</span>
                    </div>
                  </div>

                  <div className="p-4 bg-stone-900/40 border border-stone-900 rounded-xl space-y-2">
                    <span className="text-[10px] uppercase tracking-wider text-stone-500 font-mono block">المناطق المكتشفة</span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-amber-600">
                        {(() => {
                          const path = [...gameState.history, gameState.currentSceneId];
                          const visitedLocations = new Set(path.map(id => getSceneMetadata(id, SCENES[id]).location));
                          return visitedLocations.size;
                        })()}
                      </span>
                      <span className="text-xs text-stone-400">مواقع مختلفة</span>
                    </div>
                  </div>

                  <div className="p-4 bg-stone-900/40 border border-stone-900 rounded-xl space-y-2">
                    <span className="text-[10px] uppercase tracking-wider text-stone-500 font-mono block">الوضع الحالي</span>
                    <p className="text-xs font-serif font-bold text-stone-200">
                      {view === "hub" ? "مستلقٍ بأرشيف شقة المنيل" : "قيد مغامرة نشطة ومواجهة غامضة"}
                    </p>
                  </div>
                </div>

                {view === "play_naddaha" ? (
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold text-stone-300 font-serif">المسار المقطوع في كفر علوان:</h3>
                    <div className="relative border-r border-stone-800 pr-5 space-y-6">
                      {[...gameState.history, gameState.currentSceneId].map((sceneId, idx) => {
                        const sceneObj = SCENES[sceneId];
                        const meta = getSceneMetadata(sceneId, sceneObj);
                        const isLast = idx === gameState.history.length;
                        return (
                          <div key={idx} className="relative">
                            <div className={cn(
                              "absolute -right-[26px] top-1.5 w-2.5 h-2.5 rounded-full border bg-black transition-all",
                              isLast ? "border-amber-500 bg-amber-500/80 scale-125" : "border-stone-800 bg-stone-900"
                            )} />
                            <div className="space-y-1">
                              <span className="text-[9px] font-mono text-stone-500">الخطوة {idx + 1} • {meta.location}</span>
                              <h4 className="text-xs font-bold font-serif text-stone-300">{meta.name}</h4>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="p-8 text-center bg-stone-900/20 border border-stone-900 rounded-2xl">
                    <p className="text-xs text-stone-500 italic">قم ببدء تحقيق نشط في قضية "أسطورة النداهة" لتتبع مسارك الزمني والمنطقي على الخريطة.</p>
                  </div>
                )}
              </div>

              <div className="p-4 border-t border-stone-900 bg-stone-950 flex justify-between items-center text-[10px] font-mono text-stone-500">
                <span className="flex items-center gap-1">
                  <Info className="w-3 h-3" />
                  <span>خارطة ذكية تتبع تحركات وقرارات د. رفعت تلقائياً.</span>
                </span>
                <span>د. رفعت إسماعيل © 1970</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PROFILE MODAL */}
      <AnimatePresence>
        {isProfileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative max-w-3xl w-full max-h-[90vh] bg-stone-950 border border-stone-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-right"
              dir="rtl"
            >
              <div className="flex justify-between items-center px-6 py-4 border-b border-stone-900 bg-stone-900/40">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-red-950/20 rounded-lg border border-red-900/30">
                    <User className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold font-serif text-red-500">الملف الشخصي والسريري للدكتور رفعت</h2>
                    <p className="text-xs text-stone-400 font-mono">السجل الطبي والبطاقة الشخصية لل د. رفعت إسماعيل</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsProfileOpen(false)}
                  className="p-1.5 hover:bg-stone-900 rounded-lg transition-colors group cursor-pointer"
                  aria-label="إغلاق"
                >
                  <X className="w-5 h-5 text-stone-400 group-hover:text-stone-100" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
                <div className="p-5 bg-stone-900/30 border border-stone-900 rounded-xl grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <h3 className="text-amber-500 font-serif font-bold text-sm border-b border-stone-800/60 pb-2">البطاقة الشخصية</h3>
                    <div className="text-xs space-y-2 text-stone-300 font-serif">
                      <p><span className="text-stone-500 font-bold ml-1">الاسم الكامل:</span> رفعت إسماعيل</p>
                      <p><span className="text-stone-500 font-bold ml-1">المهنة:</span> طبيب أمراض دم سريري (Hematologist)</p>
                      <p><span className="text-stone-500 font-bold ml-1">الجنسية:</span> مصري</p>
                      <p><span className="text-stone-500 font-bold ml-1">مكان الإقامة:</span> شقة متواضعة، المنيل، القاهرة</p>
                      <p><span className="text-stone-500 font-bold ml-1">العمر:</span> في أواخر الخمسينيات (شيخوخة مبكرة وتعب مستمر)</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-amber-500 font-serif font-bold text-sm border-b border-stone-800/60 pb-2">البنية والصفات الجسدية</h3>
                    <p className="text-xs text-stone-300 leading-relaxed font-serif">
                      رجل طويل القامة ونحيف للغاية، جسده ضعيف نسبياً ووجهه يكسوه الشحوب والتعب المزمن جراء السهر وضغوط التدخين المتواصل. يرتدي بدلة داكنة عتيقة ومعطفاً بسيطاً، ويضع نظارة طبية سميكة لا تفارقه أبداً لمساعدته على كشف خبايا المجهول.
                    </p>
                  </div>
                </div>

                <div className="p-5 bg-stone-900/30 border border-stone-900 rounded-xl space-y-3">
                  <h3 className="text-amber-500 font-serif font-bold text-sm border-b border-stone-800/60 pb-2">السمات النفسية والأسلوب</h3>
                  <p className="text-xs text-stone-300 leading-relaxed font-serif">
                    يتميز د. رفعت <span className="text-red-400 font-semibold">بالسخرية السوداء</span> والذكاء المتوقد مع النبرة المتشائمة التلقائية. هو رجل عقلاني يرفض تصديق الخوارق ويسعى جاهداً لتفنيد كل شيء بقوانين الطب والعلم الكيميائي. جبان إلى حد ما ويعترف بخوفه طوال الوقت، لكنه لا يفر أو ينسحب إذا فرضت عليه المواجهة لحماية الأرواح. يفضل العزلة وقراءة الكتب والمخطوطات القديمة في صمت.
                  </p>
                </div>
              </div>

              <div className="p-4 border-t border-stone-900 bg-stone-950 flex justify-between items-center text-[10px] font-mono text-stone-500">
                <span>سجل الملاحظات السرية — المنيل</span>
                <span>د. رفعت إسماعيل © 1970</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HUB SELECTED GALLERY ITEM LIGHTBOX */}
      <AnimatePresence>
        {hubSelectedGalleryItem && (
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
                onClick={() => setHubSelectedGalleryItem(null)}
                className="absolute top-4 left-4 p-2 bg-stone-900 hover:bg-stone-800 border border-stone-800 text-stone-400 hover:text-stone-100 rounded-xl transition-colors cursor-pointer"
                aria-label="إغلاق"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Title Header */}
              <div className="text-right border-b border-stone-900 pb-3 mb-4">
                <span className="text-[10px] text-amber-500 font-mono font-bold tracking-wider uppercase">معرض لقطات الذاكرة البصرية (Imagen AI)</span>
                <h3 className="text-base md:text-lg font-serif font-bold text-stone-100 mt-1">{hubSelectedGalleryItem.title}</h3>
              </div>

              {/* Large Image Frame */}
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-stone-900 bg-black">
                <img 
                  src={hubSelectedGalleryItem.imageUrl} 
                  alt={hubSelectedGalleryItem.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 right-4 px-2 py-0.5 bg-black/80 border border-stone-800 rounded text-[10px] font-mono text-stone-400">
                  {hubSelectedGalleryItem.type}
                </div>
              </div>

              {/* Description & Commentary */}
              <div className="mt-5 text-right space-y-4">
                <div className="p-4 bg-stone-900/30 border border-stone-900 rounded-2xl relative">
                  <div className="absolute top-0 right-0 p-3 opacity-[0.02]">
                    <Sparkles className="w-12 h-12 text-amber-600" />
                  </div>
                  <h4 className="text-xs font-serif font-bold text-stone-400 mb-1">شرح د. رفعت إسماعيل:</h4>
                  <p className="text-sm text-stone-200 font-serif leading-relaxed italic pr-2 border-r-2 border-amber-900/40">
                    "{hubSelectedGalleryItem.description}"
                  </p>
                </div>

                {/* Prompt Blueprint */}
                <div className="space-y-1.5 text-right bg-black/50 p-4 rounded-2xl border border-stone-900/80">
                  <span className="text-[10px] font-mono text-stone-500 flex items-center gap-1">
                    <Info className="w-3.5 h-3.5 text-stone-600 animate-pulse" />
                    تعليمات التوليد الكامنة بالذكاء الاصطناعي (Imagen AI Generation Blueprint):
                  </span>
                  <p className="text-[11px] font-mono text-stone-400 leading-normal bg-black/20 p-2 rounded border border-stone-900/60 break-words select-all">
                    {hubSelectedGalleryItem.promptUsed}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
