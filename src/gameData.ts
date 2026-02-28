
export interface Choice {
  text: string;
  nextScene: string;
  action?: (state: any) => any;
  requirement?: (state: any) => boolean;
}

export interface Scene {
  id: string;
  text: string;
  background: string;
  choices: Choice[];
}

export const INITIAL_STATE = {
  health: 100,
  sanity: 100,
  inventory: ['سيجارة'] as string[],
  currentSceneId: 'start',
  history: [] as string[],
};

export const SCENES: Record<string, Scene> = {
  start: {
    id: 'start',
    text: "القاهرة، 1970. ليلة باردة كقلب عجوز. أنا رفعت إسماعيل، أقف أمام باب شقتي في المنيل. السيجارة في يدي تكاد تنتهي، وقلبي يخفق بانتظام ممل.. حتى رن جرس الهاتف بالداخل. رنينه كان يحمل نذيراً لا يخطئه حدسي.",
    background: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?q=80&w=1920&auto=format&fit=crop",
    choices: [
      { text: "أدخل وأجيب على الهاتف", nextScene: 'phone_call' },
      { text: "أتجاهل الهاتف وأكمل سيجارتي", nextScene: 'ignore_phone' }
    ]
  },
  phone_call: {
    id: 'phone_call',
    text: "رفعت؟ هذا أنا.. عزت. صوت عزت كان يرتجف. 'هناك شيء ما في المقبرة.. شيء لا يمكن تفسيره بالعلم يا رفعت. نحتاجك هنا في كفر علوان فوراً.'",
    background: "https://images.unsplash.com/photo-1534536281715-e28d76689b4d?q=80&w=1920&auto=format&fit=crop",
    choices: [
      { text: "أوافق على الذهاب (رغم قلبي الضعيف)", nextScene: 'travel_to_village' },
      { text: "أعتذر.. لست في حالة تسمح بمواجهة الأساطير", nextScene: 'stay_home' }
    ]
  },
  ignore_phone: {
    id: 'ignore_phone',
    text: "انتهت السيجارة. الهاتف توقف عن الرنين. لكن الشعور بالضيق لم يغادرني. فجأة، شعرت ببرودة غير طبيعية في الممر.. وكأن أحداً ما يقف خلفي.",
    background: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=1920&auto=format&fit=crop",
    choices: [
      { 
        text: "ألتفت بحذر", 
        nextScene: 'ghost_encounter',
        action: (state) => ({ ...state, sanity: Math.max(0, state.sanity - 20) })
      },
      { text: "أدخل شقتي بسرعة وأغلق الباب", nextScene: 'lock_door' }
    ]
  },
  travel_to_village: {
    id: 'travel_to_village',
    text: "وصلت إلى كفر علوان. الضباب يلف المكان ككفن. عزت كان ينتظرني، وجهه شاحب كالموتى. 'لقد فتحوا المقبرة يا رفعت.. المقبرة التي حذرنا منها الجميع.'",
    background: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1920&auto=format&fit=crop",
    choices: [
      { text: "أدخل المقبرة مع عزت", nextScene: 'inside_tomb' },
      { text: "أطلب منه العودة للبيت أولاً لجمع المعلومات", nextScene: 'gather_info' }
    ]
  },
  stay_home: {
    id: 'stay_home',
    text: "أغلقت الخط. جلست في مقعدي الوثير، أحاول القراءة. لكن الكلمات كانت تتراقص أمام عيني. فجأة، انطفأت الأنوار.. وسمعت صوت خربشة على النافذة. النافذة في الطابق الثالث!",
    background: "https://images.unsplash.com/photo-1519074063912-ad2a602159d7?q=80&w=1920&auto=format&fit=crop",
    choices: [
      { 
        text: "أفتح النافذة لأرى ما هناك", 
        nextScene: 'window_horror',
        action: (state) => ({ ...state, sanity: Math.max(0, state.sanity - 40) })
      },
      { 
        text: "أبحث عن شمعة وسكين المطبخ", 
        nextScene: 'prepare_defense',
        action: (state) => ({
          ...state,
          inventory: [...state.inventory, 'شمعة', 'سكين المطبخ'],
          sanity: Math.max(0, state.sanity - 10)
        })
      }
    ]
  },
  inside_tomb: {
    id: 'inside_tomb',
    text: "الهواء بالداخل ثقيل برائحة القرون الغابرة. فجأة، انغلق باب المقبرة خلفنا. صرخة عزت دوت في المكان قبل أن تنقطع فجأة. أنا الآن وحيد في الظلام.. ومعي 'شيء' آخر.",
    background: "https://images.unsplash.com/photo-1505635552518-3448ff116af3?q=80&w=1920&auto=format&fit=crop",
    choices: [
      { text: "أشعل عود ثقاب", nextScene: 'match_light' },
      { text: "أتحسس الجدران بحثاً عن مخرج", nextScene: 'feel_walls' }
    ]
  },
  ghost_encounter: {
    id: 'ghost_encounter',
    text: "التفت.. لم يكن هناك أحد. لكن على المرآة في نهاية الممر، كانت هناك كلمات مكتوبة بالبخار: 'لماذا لم تجب يا رفعت؟'. شعرت بنغزة في قلبي.. نغزة الموت.",
    background: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=1920&auto=format&fit=crop",
    choices: [
      { text: "النهاية: نوبة قلبية قاتلة", nextScene: 'game_over_heart' }
    ]
  },
  prepare_defense: {
    id: 'prepare_defense',
    text: "أمسكت بسكين المطبخ وأشعلت شمعة. الظلال بدأت تتراقص على الجدران. فجأة، سمعت صوتاً يأتي من الحمام.. صوت مياه جارية. أنا متأكد أنني أغلقت الصنبور!",
    background: "https://images.unsplash.com/photo-1519074063912-ad2a602159d7?q=80&w=1920&auto=format&fit=crop",
    choices: [
      { 
        text: "أذهب للحمام لأستطلع الأمر", 
        nextScene: 'bathroom_horror',
        action: (state) => ({ ...state, sanity: Math.max(0, state.sanity - 50) })
      },
      { text: "أخرج من الشقة فوراً", nextScene: 'escape_apartment' }
    ]
  },
  bathroom_horror: {
    id: 'bathroom_horror',
    text: "فتحت باب الحمام.. المرآة كانت مغطاة بالدماء، والمياه الجارية كانت حمراء قانئة. وفي البخار، رأيت وجهاً أعرفه جيداً.. وجهي أنا، لكنه كان ميتاً منذ زمن طويل.",
    background: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=1920&auto=format&fit=crop",
    choices: [
      { text: "النهاية: الرعب يوقف القلب", nextScene: 'game_over_heart' }
    ]
  },
  escape_apartment: {
    id: 'escape_apartment',
    text: "ركضت إلى السلم. لم أنتظر المصعد اللعين. في الشارع، كان الهواء البارد يعيد لي بعضاً من صوابي. قررت أن أذهب لعزت.. ربما كان محقاً بشأن تلك المقبرة.",
    background: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1920&auto=format&fit=crop",
    choices: [
      { text: "السفر لكفر علوان", nextScene: 'travel_to_village' }
    ]
  },
  match_light: {
    id: 'match_light',
    text: "أشعلت عود الثقاب. الضوء الضئيل كشف عن جدران مغطاة برموز غريبة. وفي الزاوية، رأيت عزت.. كان جالساً يحدق في الفراغ، وعيناه بيضاوان تماماً. 'لقد تأخرت يا رفعت.. لقد استيقظت.'",
    background: "https://images.unsplash.com/photo-1505635552518-3448ff116af3?q=80&w=1920&auto=format&fit=crop",
    choices: [
      { text: "أحاول إيقاظ عزت", nextScene: 'wake_ezzat' },
      { text: "أبحث عن مخرج آخر بسرعة", nextScene: 'find_exit' }
    ]
  },
  wake_ezzat: {
    id: 'wake_ezzat',
    text: "لمست كتفه.. فذابت ملابسه وجسده كالغبار. لم يكن عزت.. كان وهماً. فجأة، شعرت بيد باردة تمسك بكاحلي من تحت الأرض.",
    background: "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?q=80&w=1920&auto=format&fit=crop",
    choices: [
      { text: "النهاية: المقبرة تبتلعك", nextScene: 'game_over_heart' }
    ]
  },
  find_exit: {
    id: 'find_exit',
    text: "وجدت فجوة صغيرة في السقف. تسلقت بجنون، أظافري تتمزق على الحجر. خرجت إلى ضوء القمر.. كفر علوان كانت صامتة تماماً. عزت لم يخرج أبداً. عدت للقاهرة، لكنني لم أعد رفعت إسماعيل الذي أعرفه.",
    background: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1920&auto=format&fit=crop",
    choices: [
      { text: "النهاية: ناجٍ وحيد.. ومحطم", nextScene: 'start' }
    ]
  },
  window_horror: {
    id: 'window_horror',
    text: "فتحت النافذة.. لم يكن هناك شيء سوى الفراغ. لكن عندما نظرت للأسفل، رأيت نفسي أقف في الشارع، أنظر للأعلى وألوح بيدي بابتسامة مرعبة. ثم بدأت 'أنا' التي بالأسفل في التسلق.. بسرعة غير بشرية.",
    background: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=1920&auto=format&fit=crop",
    choices: [
      { text: "النهاية: مواجهة الذات المظلمة", nextScene: 'game_over_heart' }
    ]
  },
  gather_info: {
    id: 'gather_info',
    text: "ذهبنا لبيت عزت. فتح كتاباً قديماً مغطى بالجلد. 'هذه تعويذة الحماية يا رفعت. يجب أن نحفظها قبل الدخول.'",
    background: "https://images.unsplash.com/photo-1519074063912-ad2a602159d7?q=80&w=1920&auto=format&fit=crop",
    choices: [
      { 
        text: "نحفظ التعويذة وندخل المقبرة", 
        nextScene: 'inside_tomb_protected',
        action: (state) => ({
          ...state,
          inventory: [...state.inventory, 'تعويذة حماية']
        })
      }
    ]
  },
  inside_tomb_protected: {
    id: 'inside_tomb_protected',
    text: "دخلنا المقبرة. عندما حاول الباب الانغلاق، رددنا التعويذة معاً. الضوء المنبعث من الكلمات أوقف الوحش الكامن في الظلال. نجونا.. هذه المرة.",
    background: "https://images.unsplash.com/photo-1505635552518-3448ff116af3?q=80&w=1920&auto=format&fit=crop",
    choices: [
      { text: "النهاية: انتصار العلم والإيمان", nextScene: 'start' }
    ]
  },
  game_over_heart: {
    id: 'game_over_heart',
    text: "سقطت على الأرض. السيجارة الأخيرة لا تزال تدخن بجانبي. هكذا تنتهي أسطورة رفعت إسماعيل.. بموت ممل في ممر شقته. (انتهت اللعبة)",
    background: "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?q=80&w=1920&auto=format&fit=crop",
    choices: [
      { text: "حاول مرة أخرى", nextScene: 'start' }
    ]
  }
};
