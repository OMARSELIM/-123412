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
  journalEntry?: string;
}

export const INITIAL_STATE = {
  health: 100,
  sanity: 100,
  inventory: ['نظارة طبية', 'ساعة جيب'] as string[],
  currentSceneId: 'start',
  history: [] as string[],
};

export const SCENES: Record<string, Scene> = {
  start: {
    id: 'start',
    text: "القاهرة، 1970. ليلة باردة كقلب عجوز. أنا رفعت إسماعيل، أقف أمام باب شقتي في المنيل. نظارتي الطبية تنزلق على أنفي من شدة البرد وساعة جيبي تشير إلى منتصف الليل.. فجأة، رن جرس الهاتف بالداخل. رنينه كان يحمل نذيراً لا يخطئه حدسي، لكن هناك بريداً غامضاً ملقى على عتبة الباب أيضاً.",
    background: "https://images.unsplash.com/photo-1505635552518-3448ff116af3?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "بداية ليلة باردة في المنيل. رنين الهاتف المريب يحمل نذيراً لا أخطئه، وظرف بريد غامض على عتبة بابي.",
    choices: [
      { text: "أدخل وأجيب على هاتف عزت", nextScene: 'phone_call' },
      { text: "أستشير صديقتي المقربة (ماجي ماكيلوب)", nextScene: 'friend_maggie' },
      { text: "أفتح الرسالة المريبة الموجهة من غريمي الأزلي (لوسيفر)", nextScene: 'enemy_lucifer' },
      { text: "أتجاهل كل شيء وأتأمل بهدوء في مذكراتي", nextScene: 'ignore_phone' }
    ]
  },
  friend_maggie: {
    id: 'friend_maggie',
    text: "اتصلت بـ ماجي ماكيلوب في اسكتلندا. صوتها الدافئ عبر الأسلاك بدد بعضاً من الصقيع في قلبي. 'رفعت؟ احذر يا عزيزي.. النجوم لا تبشر بالخير الليلة، لكن تذكر دائماً أن عقلنا هو درعنا الأقوى.' كلمات ماجي الدافئة رفعت معنوياتي واستعادت بعض سكينة عقلي.",
    background: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "اتصلت بماجي ماكيلوب في اسكتلندا. صوتها الدافئ بدد صقيع قلبي ونبهني إلى أهمية التمسك بالعقل والمنطق.",
    choices: [
      { 
        text: "أشكرها، ثم أجيب على الهاتف الذي عاود الرنين بالداخل", 
        nextScene: 'phone_call', 
        action: (state) => ({ 
          ...state, 
          sanity: Math.min(100, state.sanity + 15), 
          inventory: state.inventory.includes('نصيحة ماجي') ? state.inventory : [...state.inventory, 'نصيحة ماجي'] 
        }) 
      },
      { text: "أطلب منها الحضور فوراً إلى مصر لمساعدتي", nextScene: 'maggie_travels' }
    ]
  },
  maggie_travels: {
    id: 'maggie_travels',
    text: "وافقت ماجي بلا تردد وقالت إنها ستستقل أول طائرة إلى القاهرة. وجود صديق وفي مثله يخفف أعباء قلبي الضعيف ويمنحني شجاعة فائقة. الآن، حان الوقت لمعرفة طبيعة الخطر في كفر علوان.",
    background: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "ماجي قررت السفر لمساعدتي في مصر بلا تردد. تباً لقلبي الذي يخفق بقوة الآن.. وجودها يمنحني شجاعة فائقة.",
    choices: [
      { 
        text: "السفر إلى كفر علوان في انتظار وصول ماجي", 
        nextScene: 'travel_to_village', 
        action: (state) => ({ 
          ...state, 
          inventory: state.inventory.includes('دعم ماجي') ? state.inventory : [...state.inventory, 'دعم ماجي'] 
        }) 
      }
    ]
  },
  enemy_lucifer: {
    id: 'enemy_lucifer',
    text: "أمسكت بالرسالة السوداء ذات الختم الشمعي الغامض. إنها من 'لوسيفر'.. غريمي الأزلي ومنافسي الغامض. كتب فيها بتهكم: 'أهلاً بك في لعبتي المفضلة يا دكتور رفعت. الموت يتربص بك في كفر علوان، وأنا أتطلع بشوق لخسارة روحك العجوز الليلة.' شعرت بنغزة برودة وضيق في التنفس.",
    background: "https://images.unsplash.com/photo-1511140595953-fc7dc30ed00c?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "فتحت رسالة لوسيفر السوداء. غريمي يتحداني بتهكمه المعتاد ويتوعدني بالموت في كفر علوان. اللعبة المظلمة بدأت.",
    choices: [
      { 
        text: "أمزق الرسالة وأتحدى تهديداته (الذهاب لكفر علوان)", 
        nextScene: 'travel_to_village', 
        action: (state) => ({ 
          ...state, 
          sanity: Math.max(0, state.sanity - 20), 
          health: Math.max(0, state.health - 15) 
        }) 
      },
      { text: "أستسلم للخوف للحظة وألتزم شقتي الليلة", nextScene: 'stay_home' }
    ]
  },
  phone_call: {
    id: 'phone_call',
    text: "رفعت؟ هذا أنا.. عزت. صوت عزت كان يرتجف. 'هناك شيء ما في المقبرة.. شيء لا يمكن تفسيره بالعلم يا رفعت. نحتاجك هنا في كفر علوان فوراً.'",
    background: "https://images.unsplash.com/photo-1534536281715-e28d76689b4d?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "مكالمة عزت المرتجفة من كفر علوان. يستغيث بي للذهاب بسبب شيء خارق للطبيعة لا يمكن تفسيره علمياً داخل مقبرة القرية.",
    choices: [
      { text: "أوافق على الذهاب (رغم قلبي الضعيف)", nextScene: 'travel_to_village' },
      { text: "أعتذر.. لست في حالة تسمح بمواجهة الأساطير", nextScene: 'stay_home' }
    ]
  },
  ignore_phone: {
    id: 'ignore_phone',
    text: "توقف الهاتف عن الرنين. الصمت المطبق خيم على أركان الشقة، لكن الشعور بالضيق لم يغادرني. فجأة، شعرت ببرودة غير طبيعية في الممر.. وكأن أحداً ما يقف خلفي تماماً يراقب أنفاسي.",
    background: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "تجاهلت المكالمة. الصمت المطبق خيم على أركان الشقة ومعه شعور مريب ببرودة لا تنتمي لهذا العالم في ممر المنزل.",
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
    text: "وصلت إلى كفر علوان. الضباب يلف المكان ككفن غريب. عزت ينتظرني في خوف، ووجوه أهالي الكفر تتوجس ريبة من القادمين الجدد. هناك دروب متشعبة تسلكها خطاي الآن.",
    background: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "وصلت إلى كفر علوان الغامضة والمحفوفة بالمخاطر والأساطير الريفية الحية.",
    choices: [
      { text: "أدخل المقبرة الأثرية مباشرة مع عزت", nextScene: 'inside_tomb' },
      { text: "أذهب لبيت عزت لجمع المعلومات ودراسة المخطوطات القديمة", nextScene: 'gather_info' },
      { text: "استكشف حقول الذرة المجاورة بعد سماع همسات غامضة تفوق الخيال", nextScene: 'village_fields' },
      { text: "أتوقف عند مقهى القرية القديم لأسأل كبار السن وعمدة الكفر", nextScene: 'village_cafe' }
    ]
  },
  village_fields: {
    id: 'village_fields',
    text: "الضباب يزحف كثيفاً فوق حقول الذرة الشاهقة. وفجأة، رن في أذني صوت ناعم، ساحر، يبدد برودة الليلة ويناديني برقة: 'رفعت... تعال إليّ يا رفعت..'. يالها من نبرة تشبه تماماً صوت خطيبتي السابقة شيراز! هل هي أسطورة 'النداهة' الريفية الشهيرة تعود لتصطادني؟",
    background: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "ضللت طريقي داخل حقول الذرة في كفر علوان، حيث ترامى إلي صوت ناعم يناديني باسمي.. شكوك كبيرة حول النداهة.",
    choices: [
      { 
        text: "أتتبع الصوت العذب بجاذبية مغناطيسية غريبة لا تقاوم", 
        nextScene: 'follow_naddaha',
        action: (state) => ({ ...state, sanity: Math.max(0, state.sanity - 25) })
      },
      { 
        text: "أستخدم نظارتي الطبية وأركز تفكيري العلمي لكشف الخديعة البصرية", 
        nextScene: 'glasses_naddaha',
        requirement: (state) => state.inventory.includes('نظارة طبية')
      },
      { 
        text: "أغمض عيني وأردد آيات من الذكر الحكيم متسلحاً بقوة الإيمان والمنطق", 
        nextScene: 'resist_naddaha',
        action: (state) => ({ ...state, sanity: Math.min(100, state.sanity + 20) })
      }
    ]
  },
  follow_naddaha: {
    id: 'follow_naddaha',
    text: "سرقني جمال الصوت الأخاذ. تغلغلت عميقاً في الحقول الطينية حتى وجدت نفسي أقف على حافة ترعة الكفر المظلمة الساكنة. هناك رأيت فتاة ترتدي رداءً أبيض ناصعاً، تمد يدها الباردة كالثلج نحوي. وحين اقتربت، تحول وجهها الجميل فجأة إلى جمجمة مروعة متآكلة!",
    background: "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "النداهة كادت تودي بحياتي عند ترعة الكفر بعد أن كشفت عن وجهها الحقيقي المرعب.",
    choices: [
      { 
        text: "أستعين بنصيحة ماجي العقلانية لاستعادة وعيي وكسر التنويم المغناطيسي", 
        nextScene: 'maggie_naddaha_save',
        requirement: (state) => state.inventory.includes('نصيحة ماجي') || state.inventory.includes('دعم ماجي')
      },
      { 
        text: "أحاول التراجع والهروب بكل قوتي المتبقية", 
        nextScene: 'escape_naddaha',
        action: (state) => ({ ...state, health: Math.max(0, state.health - 40), sanity: Math.max(0, state.sanity - 30) })
      }
    ]
  },
  maggie_naddaha_save: {
    id: 'maggie_naddaha_save',
    text: "تذكرت همس ماجي عبر الهاتف: 'العقل والمنطق هما درعنا الأقوى'. تمكنت من كسر سحر التنويم المغناطيسي، فتراجعت خطوة للخلف قبل أن أسقط في المياه الآسنة. النداهة صرخت في غيظ عارم واختفت وسط الضباب كالدخان. استعدت كامل رباطة جأشي العقلية.",
    background: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "بفضل ذكريات نصيحة ماجي العقلانية، كسرت وهم النداهة ونجوت بسلام من شباكها القاتلة.",
    choices: [
      { text: "أعود مسرعاً ونحو طريق المقبرة الرئيسي", nextScene: 'travel_to_village' }
    ]
  },
  escape_naddaha: {
    id: 'escape_naddaha',
    text: "حاولت التراجع والفرار، لكن الأرض الطينية اللزجة انزلقت من تحت قدمي. سقطت في مياه الترعة العميقة والباردة. خارت قوايا تماماً بينما امتدت يدا النداهة لتسحبني للأسفل.. قلبي العليل لم يتحمل البرودة والضغط الشديد.",
    background: "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "سقطت في مياه الترعة الآسنة بعد مطاردة النداهة واستسلم قلبي الواهن للموت غرقاً.",
    choices: [
      { text: "النهاية: ضحية أخرى للنداهة", nextScene: 'game_over_heart' }
    ]
  },
  glasses_naddaha: {
    id: 'glasses_naddaha',
    text: "أعدت ضبط نظارتي الطبية وحدقت جيداً عبر كثافة الضباب والمجال البصري. بفضل منطقي العلمي، تبين لي أن هذا الصوت العذب لا ينبعث من كائن خارق، بل من مكبر صوت صغير مخبأ بعناية فائقة بين أعواد الذرة! لوسيفر يحاول العبث بعقلي وتشتيت انتباهي!",
    background: "https://images.unsplash.com/photo-1505635552518-3448ff116af3?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "كشفت خدعة لوسيفر العلمية بفضل نظارتي الطبية، حيث تبين أن النداهة ما هي إلا مكبر صوت مخبأ للتلاعب النفسي بي.",
    choices: [
      { 
        text: "أحطم مكبر الصوت بقدمي وأستولي على البطاريات والمكونات المفيدة", 
        nextScene: 'smash_speaker',
        action: (state) => ({
          ...state,
          inventory: state.inventory.includes('بطارية كشاف') ? state.inventory : [...state.inventory, 'بطارية كشاف']
        })
      }
    ]
  },
  smash_speaker: {
    id: 'smash_speaker',
    text: "حطمت الجهاز بقدمي، فانقطع الصوت فوراً وحل صمت مريح في الحقل الشاسع. استخرجت من داخله بطارية كشاف قوية وممتلئة قد تفيدني للغاية لإنارة ظلمات المقبرة الدامسة. أشعر بانتصار عقلي باهر!",
    background: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "حطمت جهاز لوسيفر وحصلت على بطارية كشاف قوية لتنير طريقي القادم.",
    choices: [
      { text: "أعود بانتصار إلى ممر القرية الرئيسي حاملاً البطارية", nextScene: 'travel_to_village' }
    ]
  },
  resist_naddaha: {
    id: 'resist_naddaha',
    text: "أغمضت عيني وتمسكت برباطة جأشي الخالصة، مكرراً في أعماقي أن هذا محض وهم وهلوسة بصرية وسمعية ناتجة عن التوتر وضيق قلبي. ببطء وهدوء، خفت الصوت الجميل حتى تلاشى تماماً تاركاً خلفه سلاماً واثقاً. خرجت من الحقل بسلام وقد اكتسبت ثقة نفسية منيعة وعاد عقلي لقمة توازنه.",
    background: "https://images.unsplash.com/photo-1519074063912-ad2a602159d7?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "قاومت نداء النداهة بقوة التفكير العقلاني والمنطق الصارم، فخرجت سالماً ومعافى ذهنياً ونفسياً.",
    choices: [
      { 
        text: "أتابع تقدمي نحو المقبرة بروح معنوية مرتفعة", 
        nextScene: 'travel_to_village',
        action: (state) => ({
          ...state,
          inventory: state.inventory.includes('ثبات نفسي') ? state.inventory : [...state.inventory, 'ثبات نفسي']
        })
      }
    ]
  },
  village_cafe: {
    id: 'village_cafe',
    text: "المقهى القديم المتهالك تنبعث منه روائح الشيشة والقهوة المغلية ببطء. يجلس فيه بضعة فلاحين ينظرون إلي بريبة وقلق. وفي زاوية مظلمة، يجلس الشيخ حسنين، حارس المقابر القديم، يحمل سبحة طويلة ذات حبات سوداء وعيناه تحكيان قصصاً مرعبة ومخفية عن الأساطير.",
    background: "https://images.unsplash.com/photo-1519074063912-ad2a602159d7?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "دخلت مقهى كفر علوان والتقيت بالشيخ حسنين حارس المقابر القديم والمليء بالأسرار.",
    choices: [
      { 
        text: "أجلس بجانبه وأعرض عليه ساعة جيبي القديمة كهدية مقابل بوحه بأسرار المقبرة ومخارجها السرية", 
        nextScene: 'bribe_hassanein',
        requirement: (state) => state.inventory.includes('ساعة جيب'),
        action: (state) => ({
          ...state,
          inventory: state.inventory.filter((item: string) => item !== 'ساعة جيب')
        })
      },
      { 
        text: "أحدثه بوقار وأدب طالب العلم، محاولاً إقناعه بمشاركة ما يعرفه بالمنطق", 
        nextScene: 'persuade_hassanein'
      },
      { 
        text: "أطلب كوباً من الشاي الساخن والداكن لأسترد طاقتي المنهكة أولاً", 
        nextScene: 'drink_tea',
        action: (state) => ({ ...state, health: Math.min(100, state.health + 10) })
      }
    ]
  },
  drink_tea: {
    id: 'drink_tea',
    text: "شربت كوباً من الشاي الصعيدي الساخن والثقيل للغاية. دفء كوب الشاي أعاد بعض القوة والحيوية لجسدي العجوز وقلبي المنهك، لكن فجأة شعرت بنظرات حادة تخترق ظهري من النافذة المظلمة للمقهى وكأن أحداً يترصد بي في الخفاء.",
    background: "https://images.unsplash.com/photo-1519074063912-ad2a602159d7?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "ارتشفت الشاي في مقهى الكفر وشعرت بعيون خفية تراقب حركاتي من خلف النافذة المظلمة.",
    choices: [
      { text: "ألتفت بسرعة خارقة للعادة لاستكشاف هوية المراقب", nextScene: 'spy_look' },
      { text: "أتجاهل الشعور بالقلق وأعود للتحدث مع الشيخ حسنين حارس المقابر", nextScene: 'persuade_hassanein' }
    ]
  },
  spy_look: {
    id: 'spy_look',
    text: "التفت بسرعة خاطفة فلم ألمح سوى عباءة سوداء تختفي خلف ركن المنزل المجاور. لوسيفر بلا شك! يراقب كل تحركاتي كالفهد الجائع. لكنه ترك وراءه عمداً على حافة النافذة مفتاحاً حديدياً قديماً مكسور الطرف.",
    background: "https://images.unsplash.com/photo-1511140595953-fc7dc30ed00c?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "لمحت طيف لوسيفر يهرب في الظلام، مخلفاً وراءه مفتاحاً قديماً غامضاً ومغرياً لجمع خيوطه.",
    choices: [
      { 
        text: "أستولي على المفتاح القديم وأقفل عائداً لاستجواب الشيخ حسنين", 
        nextScene: 'village_cafe_back',
        action: (state) => ({
          ...state,
          inventory: state.inventory.includes('مفتاح قديم') ? state.inventory : [...state.inventory, 'مفتاح قديم']
        })
      }
    ]
  },
  village_cafe_back: {
    id: 'village_cafe_back',
    text: "عدت إلى طاولة الشيخ حسنين وأنا ممسك بالمفتاح القديم المصدوع. حين رآه الشيخ، شهق بذعر وارتعدت ملامحه: 'يا الهي! هذا مفتاح السرداب السحيق للمقبرة.. السرداب الملعون الذي يحرسه الجاثوم الرهيب! إياك وأن تستخدمه يا دكتور رفعت!'",
    background: "https://images.unsplash.com/photo-1519074063912-ad2a602159d7?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "عرضت المفتاح على الشيخ حسنين فكشف لي بذعر أنه مفتاح سرداب الجاثوم الملعون تحت المقبرة.",
    choices: [
      { text: "أسأله بلهفة عن كيفية التغلب على الجاثوم إن واجهته", nextScene: 'ask_jathoum' }
    ]
  },
  ask_jathoum: {
    id: 'ask_jathoum',
    text: "قال الشيخ حسنين والهمس يكاد يختنق في حنجرته: 'الجاثوم كابوس حي يتغذى على خوفك وعقلك الباطن. إن تجرأت ودخلت، يجب أن تبقي ذهنك منيعاً، أو تستعين بشيء مبارك لدفعه.' ثم أخرج من جيبه تميمة عاجية مباركة ومنحها لي هامساً: 'لتكن هذه حمايتك يا بني.'",
    background: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "منحني الشيخ حسنين تميمة مباركة ونصحني بكيفية مواجهة الجاثوم بالصلابة النفسية.",
    choices: [
      { 
        text: "أشكر الشيخ بامتنان عميق وأتجه نحو المقبرة لخوض المواجهة الحتمية", 
        nextScene: 'travel_to_village',
        action: (state) => ({
          ...state,
          inventory: state.inventory.includes('تميمة مباركة') ? state.inventory : [...state.inventory, 'تميمة مباركة']
        })
      }
    ]
  },
  bribe_hassanein: {
    id: 'bribe_hassanein',
    text: "أمسك الشيخ حسنين بساعة جيبي القديمة والذهبية بامتنان طاغٍ، ثم لمعت عيناه بنور غامض: 'يا دكتور رفعت، سأهديك سراً ثميناً لا يعرفه أحد من أهل الكفر. المقبرة الأثرية تحوي سرداباً سفلياً يجنبك الغرفة الرئيسية المنهارة. خذ هذه الخريطة الحجرية القديمة لتسير بأمان وتفادي الفخاخ الموتية!'",
    background: "https://images.unsplash.com/photo-1519074063912-ad2a602159d7?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "قايضت ساعة جيبي مع الشيخ حسنين مقابل الحصول على خريطة السراديب السرية للمقبرة.",
    choices: [
      { 
        text: "آخذ الخريطة الحجرية الثمينة وأمضي قدماً نحو المقبرة", 
        nextScene: 'travel_to_village',
        action: (state) => ({
          ...state,
          inventory: state.inventory.includes('خريطة السراديب') ? state.inventory : [...state.inventory, 'خريطة السراديب']
        })
      }
    ]
  },
  persuade_hassanein: {
    id: 'persuade_hassanein',
    text: "تحدثت معه برزانة وهدوء الطبيب المعتدل. تنهد الشيخ حسنين بأسى وقال: 'يا رفعت، العلم الذي تدرسه يقف عاجزاً أحياناً. المقبرة مسدودة منذ قرن كامل لأن بداخلها كياناً أسطورياً يدعى العساس، يفتك بكل معتدٍ. إن دخلت ووجدت نفسك في مأزق ميت، ابحث عن نقش الهلال المحفور على الجدار الجانبي واضغط عليه بقوة لفتح المخرج البديل.'",
    background: "https://images.unsplash.com/photo-1505635552518-3448ff116af3?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "أخبرني الشيخ حسنين عن العساس، ونصحني بالبحث عن نقش الهلال على جدار المقبرة عند الطوارئ لفتح مخرج نجاة.",
    choices: [
      { 
        text: "أدون هذه المعلومة الذهبية بذاكرتي وأمضي نحو المقبرة", 
        nextScene: 'travel_to_village',
        action: (state) => ({
          ...state,
          inventory: state.inventory.includes('معرفة نقش الهلال') ? state.inventory : [...state.inventory, 'معرفة نقش الهلال']
        })
      }
    ]
  },
  stay_home: {
    id: 'stay_home',
    text: "أغلقت الخط. جلست في مقعدي الوثير، أحاول القراءة. لكن الكلمات كانت تتراقص أمام عيني. فجأة، انطفأت الأنوار.. وسمعت صوت خربشة على النافذة. النافذة في الطابق الثالث!",
    background: "https://images.unsplash.com/photo-1519074063912-ad2a602159d7?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "قررت البقاء في المنزل ومحاولة القراءة. لكن انطفأت الأنوار وسمعت صوت خربشة مريبة ومخيفة على زجاج نافذة الطابق الثالث.",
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
          inventory: state.inventory.includes('شمعة') ? state.inventory : [...state.inventory, 'شمعة', 'سكين المطبخ'],
          sanity: Math.max(0, state.sanity - 10)
        })
      }
    ]
  },
  inside_tomb: {
    id: 'inside_tomb',
    text: "الهواء بالداخل ثقيل برائحة القرون الغابرة. فجأة، انغلق باب المقبرة خلفنا. صرخة عزت دوت في المكان قبل أن تنقطع فجأة. أنا الآن وحيد في الظلام.. ومعي 'شيء' آخر.",
    background: "https://images.unsplash.com/photo-1505635552518-3448ff116af3?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "بوابة المقبرة أغلقت خلفنا فجأة كفك وحش كاسر. عزت صرخ صرخة تلاشى صداها.. وبقيت وحيداً في الظلام الدامس مع المجهول.",
    choices: [
      { 
        text: "أستخدم خريطة الشيخ حسنين لسلوك الممر السفلي الآمن", 
        nextScene: 'secret_catacomb',
        requirement: (state) => state.inventory.includes('خريطة السراديب')
      },
      { 
        text: "أستخدم المفتاح القديم الذي تركه لوسيفر لفتح البوابة الحديدية تحت الأقدام", 
        nextScene: 'iron_hatch',
        requirement: (state) => state.inventory.includes('مفتاح قديم')
      },
      { text: "أشعل عود ثقاب لاستكشاف المحيط الضيق", nextScene: 'match_light' },
      { text: "أتحسس الجدران المظلمة بيأس بحثاً عن أي مخرج", nextScene: 'feel_walls' }
    ]
  },
  secret_catacomb: {
    id: 'secret_catacomb',
    text: "باتباع الخريطة الحجرية الدقيقة، تجنبت الممر الرئيسي الذي انهار فجأة بجلبة مرعبة، وهبطت لدرج مخفي يؤدي لسرداب سري مضاء بشموع أزلية خضراء. وفي نهاية السرداب، صعقت برؤية تابوت فرعوني محاط بأجهزة كيميائية حديثة ومركبات غازية متطورة! لوسيفر كان هنا، ويدير مؤامرة لإنتاج غاز مهلوس خارق للعادة يغرق به أهل كفر علوان في رعب دائم لجني ثرواتهم!",
    background: "https://images.unsplash.com/photo-1511140595953-fc7dc30ed00c?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "سلكت السرداب السري باستخدام الخريطة لأكتشف مختبراً كيميائياً للوسيفر يهدف لإغراق الكفر بالغاز المهلوس.",
    choices: [
      { 
        text: "أجمع عينة من هذا الغاز المهلوس في قارورة طبية بحوزتي لإثبات الحقيقة علمياً أمام العالم", 
        nextScene: 'gather_gas',
        action: (state) => ({
          ...state,
          inventory: state.inventory.includes('عينة غاز') ? state.inventory : [...state.inventory, 'عينة غاز']
        })
      },
      { 
        text: "أضرم النيران في أوراقه ومركباته للقضاء على مؤامرته للأبد", 
        nextScene: 'burn_notes',
        action: (state) => ({ ...state, sanity: Math.min(100, state.sanity + 10) })
      }
    ]
  },
  gather_gas: {
    id: 'gather_gas',
    text: "بينما أسحب الغاز السائل بحذر إلى قارورة الأنسولين الفارغة لدي، رن في جنبات السرداب تصفيق حاد وبارد. ظهر لوسيفر من خلف الظلال والابتسامة الماكرة تغطي ثناياه: 'عبقري كالعادة يا رفعت.. لكنك حشرت نفسك في مصيدتي وستختنق بغازك المفضل الليلة!' وبضغطة زر، بدأ صمام الغاز المهلوس ينفث سحباً سامة حمراء!",
    background: "https://images.unsplash.com/photo-1511140595953-fc7dc30ed00c?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "حاصرني لوسيفر داخل السرداب وبدأ في نفث الغاز المهلوس لتدميري نفسياً وجسدياً.",
    choices: [
      { 
        text: "أستعين بنصائح ماجي العقلانية وتميمة الشيخ حسنين لحبس أنفاسي والهرب من الباب الخلفي المكتشف بالخريطة", 
        nextScene: 'escape_gas_success',
        requirement: (state) => state.inventory.includes('نصيحة ماجي') || state.inventory.includes('تميمة مباركة'),
        action: (state) => ({ ...state, health: Math.max(0, state.health - 10) })
      },
      { 
        text: "أحاول التدافع مع لوسيفر في عراك جسدي يائس للخروج", 
        nextScene: 'escape_gas_fail'
      }
    ]
  },
  escape_gas_success: {
    id: 'escape_gas_success',
    text: "باستحضار نصائح ماجي العقلانية المنيعة، حبست أنفاسي ونظمت ضربات قلبي المضطربة، متفادياً استنشاق الغاز الأحمر السام. قفزت بمرونة تفوق عمري من بين الصخور الوعرة عبر المخرج السري المرسوم بالخريطة. هربت للخارج مستنشقاً الهواء العليل للريف المصري، حاملاً دليلي المادي القاطع لإفشال مؤامرة لوسيفر الشيطانية وإنقاذ كفر علوان بالكامل!",
    background: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "نجحت في تفادي الغاز السام بفضل نصائح ماجي وتميمة حارس المقبرة، كاشفاً مؤامرة لوسيفر العلمية بالدليل المادي القاطع.",
    choices: [
      { text: "النهاية السعيدة: انتصار العقل العلمي وإنقاذ الكفر", nextScene: 'start' }
    ]
  },
  escape_gas_fail: {
    id: 'escape_gas_fail',
    text: "حاولت الاشتباك الجسدي مع لوسيفر، لكن قلبي العليل خذلني وتسرب الغاز الأحمر السام إلى قصباتي الهوائية الضعيفة. بدأت أهلوِس برؤية جثث ومومياوات متحركة تمزق لحمي، وسرعان ما خارت قواي واستسلمت للموت في أرض السرداب المظلمة بينما لوسيفر يضحك بانتصار مطلق.",
    background: "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "انهزمت في صراعي مع لوسيفر واستنشقت الغاز المهلوس الذي أنهى حياتي وسط الكوابيس.",
    choices: [
      { text: "النهاية: ضحية كوابيس لوسيفر المصنوعة", nextScene: 'game_over_heart' }
    ]
  },
  burn_notes: {
    id: 'burn_notes',
    text: "قذفت عود ثقاب مشتعل على ممتلكات وأوراق لوسيفر الكيميائية المعبأة بالكحول ومواد سريعة الاشتعال. انطلقت كتلة لهب برتقالية هائلة التهمت مؤامرة لوسيفر بأكملها في لحظات. تصاعدت النيران وبدأ السرداب ينهار بصخور ضخمة. ركضت كالمجنون متجنباً الصخور المتساقطة حتى قذفت بنفسي خارج المقبرة لتنهار البوابة خلفي تماماً مدمرة الشر للأبد!",
    background: "https://images.unsplash.com/photo-1511140595953-fc7dc30ed00c?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "أحرقت مختبر لوسيفر ومركباته ودمرت السرداب الملعون فوق رأسه ورأسه شروره، ناجياً بأعجوبة.",
    choices: [
      { text: "النهاية البطولية: دفن الشر تحت أنقاض التاريخ", nextScene: 'start' }
    ]
  },
  iron_hatch: {
    id: 'iron_hatch',
    text: "فتحت البوابة الحديدية الثقيلة في أرضية المقبرة مستخدماً المفتاح القديم المصدوع. هبطت عبر سلم حجري حلزوني يقطر رطوبة وعفونة حتى بلغت حجرة مظلمة دامسة كالقبر. وفجأة، تجسد أمامي ضباب أسود كثيف وجسد هائل يجثم بثقل خارق للطبيعة على صدري وعقلي الباطن.. إنه الجاثوم الملعون! أصابني شلل حركي مطبق وعجز لساني عن الصراخ والنداء!",
    background: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "هبطت لغرفة الجاثوم السفلى بالمفتاح القديم لأواجه الشلل المطبق والثقل الكابوسي للجاثوم فوق صدري العليل.",
    choices: [
      { 
        text: "أرفع التميمة المباركة التي أهداها لي الشيخ حسنين لطرد الكيان الشيطاني ببركتها", 
        nextScene: 'jathoum_amulet',
        requirement: (state) => state.inventory.includes('تميمة مباركة')
      },
      { 
        text: "أقاوم الشلل بقوة الإرادة والعقل الخالص مستنداً إلى 'الثبات النفسي' الذي اكتسبته", 
        nextScene: 'jathoum_will',
        requirement: (state) => state.inventory.includes('ثبات نفسي')
      },
      { 
        text: "أستسلم للذعر والخوف والظلام الطاغي على عقلي", 
        nextScene: 'jathoum_death',
        action: (state) => ({ ...state, health: 0, sanity: 0 })
      }
    ]
  },
  jathoum_amulet: {
    id: 'jathoum_amulet',
    text: "بأصابع مرتعشة، قبضت على التميمة العاجية التي منحني إياها الشيخ حسنين. فجأة، توهجت التميمة بوميض أزرق ساطع دافئ تبدد على إثره الضباب الأسود الجاثم فوق صدري. صرخ الكيان صرخة مروعة واختفى كأعقاب دخان متبخرة. وفي ركن الغرفة خلفه، عثرت على صندوق خشبي قديم مغلق، يحوي مذكرات والدي المفقودة منذ عقود!",
    background: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "طردت الجاثوم الملعون بفضل توهج التميمة المباركة، وعثرت على صندوق والدي ومذكراته الثمينة.",
    choices: [
      { 
        text: "آخذ مذكرات والدي المليئة بأسرار العائلة وأمضي للخارج منتصراً", 
        nextScene: 'save_father_notes',
        action: (state) => ({
          ...state,
          inventory: state.inventory.includes('مذكرات والدي') ? state.inventory : [...state.inventory, 'مذكرات والدي']
        })
      }
    ]
  },
  save_father_notes: {
    id: 'save_father_notes',
    text: "خرجت من المقبرة منتصب القامة حاملاً مذكرات والدي العتيقة التي تكشف أخيراً الأصول العلمية والماورائية لقصص عائلتنا والظواهر الغريبة التي طاردتنا طوال العمر. وضعت حداً فاصلاً للجاثوم وحققت غايتي الشخصية الكبرى في هذه الحياة البائسة.",
    background: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "فككت شفرات الماضي وحصلت على مذكرات والدي الثمينة التي تشرح كل خبايا الظواهر الخارقة لعائلتنا.",
    choices: [
      { text: "النهاية العظيمة: فك خبايا الماضي المجهول", nextScene: 'start' }
    ]
  },
  jathoum_will: {
    id: 'jathoum_will',
    text: "مستنداً إلى صلابتي النفسية وثباتي الراسخ، جادلت نفسي علمياً بأن هذا الكيان ليس سوى 'شلل النوم الخانق' وهو محض هلوسة ذهنية يسهل التغلب عليها بالهدوء والتركيز وتنظيم الشهيق والزفير. تدريجياً، بدأت أصابعي تتحرك، ثم يدي بالكامل، ليندحر الكيان ويتبدد مهزوماً ومنكسراً أمام منطق العقل البشري الصارم! نجوت ووقفت بصلابة على قدمي.",
    background: "https://images.unsplash.com/photo-1519074063912-ad2a602159d7?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "قهرت الجاثوم عن طريق التحليل العلمي وشجاعة العقل الفذة كاسراً قيد الوهم الشيطاني.",
    choices: [
      { text: "النهاية السعيدة: انتصار المنطق والعلم على الكوابيس الخارقة", nextScene: 'start' }
    ]
  },
  jathoum_death: {
    id: 'jathoum_death',
    text: "أكلني الرعب المحيط ولم أستطع مقاومة الكابوس الكامن. استسلم عقلي الباطن تماماً لسيطرة الجاثوم المطبق، فتوقف قلبي الهش والضعيف عن الخفقان في عتمة تلك الحجرة السفلية المنسية للأبد.",
    background: "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "استسلمت لقوة الجاثوم المرعبة في السرداب السفلي وتوقف قلبي المريض عن الخفقان.",
    choices: [
      { text: "النهاية: مستنقع الكوابيس الأبدية", nextScene: 'game_over_heart' }
    ]
  },
  ghost_encounter: {
    id: 'ghost_encounter',
    text: "التفت.. لم يكن هناك أحد. لكن على المرآة في نهاية الممر، كانت هناك كلمات مكتوبة بالبخار: 'لماذا لم تجب يا رفعت؟'. شعرت بنغزة في قلبي.. نغزة الموت.",
    background: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "التفت بحذر فلم أجد أحداً، لكن على بخار المرآة كُتبت عبارة مريبة تسألني 'لماذا لم تجب يا رفعت؟'. قلبي يضيق بشدة.",
    choices: [
      { text: "النهاية: نوبة قلبية قاتلة", nextScene: 'game_over_heart' }
    ]
  },
  prepare_defense: {
    id: 'prepare_defense',
    text: "أمسكت بسكين المطبخ وأشعلت شمعة. الظلال بدأت تتراقص على الجدران. فجأة، سمعت صوتاً يأتي من الحمام.. صوت مياه جارية. أنا متأكد أنني أغلقت الصنبور!",
    background: "https://images.unsplash.com/photo-1519074063912-ad2a602159d7?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "أمسكت بشمعة وسكين مطبخ صدئ. صوت جريان مياه غامض يأتي من الحمام يعلن للتو عن زائر غير مرحب به.",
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
    journalEntry: "فتحت باب الحمام لأواجه الرعب المطلق: مرآة ملطخة بالدماء ووجهي أنا الميت وهو يبتسم لي ساخراً.",
    choices: [
      { text: "النهاية: الرعب يوقف القلب", nextScene: 'game_over_heart' }
    ]
  },
  escape_apartment: {
    id: 'escape_apartment',
    text: "ركضت إلى السلم. لم أنتظر المصعد اللعين. في الشارع، كان الهواء البارد يعيد لي بعضاً من صوابي. قررت أن أذهب لعزت.. ربما كان محقاً بشأن تلك المقبرة.",
    background: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "فررت من الشقة كالفأر المذعور هرباً إلى الشارع. الهواء البارد أعاد لي توازني، وقررت السفر فوراً لملاقاة عزت في كفر علوان.",
    choices: [
      { text: "السفر لكفر علوان", nextScene: 'travel_to_village' }
    ]
  },
  lock_door: {
    id: 'lock_door',
    text: "دخلت الشقة وأغلقت الباب خلفي بقوة. أدرت المزلاج ثلاث مرات. لكن فجأة، سمعت صوتاً من خلف الباب مباشرة.. صوت عزت يهمس باسمي بنبرة باردة وميتة: 'رفعت.. افتح، الباب لن يحميك مني'.",
    background: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "أغلقت باب الشقة بإحكام، لكن عزت وقف خلف الباب مباشرة يهمس باسمي بصوت ميت ويبدد وهم الأمان.",
    choices: [
      { text: "النهاية: الرعب يوقف قلبي", nextScene: 'game_over_heart' }
    ]
  },
  feel_walls: {
    id: 'feel_walls',
    text: "أخذت أتحسس الجدران الباردة والرطبة في الظلام الدامس. أصابعي لمست شيئاً لزجاً ودافئاً.. ليس حجراً، بل نسيجاً حياً ينبض ببطء مريب وغريب! فجأة، بدأت جدران المقبرة تتحرك لتنطبق علينا وتطحن عظامنا!",
    background: "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "تحسست جدران المقبرة في الظلام الدامس فلمست نسيجاً حياً ينبض، قبل أن تتسارع الجدران في الانطباق علينا.",
    choices: [
      { 
        text: "أستخدم معرفتي بنقش الهلال السري المحفور على الجدار للضغط عليه فوراً", 
        nextScene: 'press_crescent',
        requirement: (state) => state.inventory.includes('معرفة نقش الهلال')
      },
      { 
        text: "أستسلم لمصيري المحتوم تحت ركام المقبرة", 
        nextScene: 'feel_walls_death',
        action: (state) => ({ ...state, health: 0, sanity: 0 })
      }
    ]
  },
  feel_walls_death: {
    id: 'feel_walls_death',
    text: "انطبقت جدران المقبرة الحجرية الضخمة علينا بقوة ساحقة لا ترحم، لتتحول أجسادنا الهشة إلى غبار مضاف لتاريخ المقبرة المظلم.",
    background: "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "انطبقت علينا جدران المقبرة الملعونة لتسحق عظامنا وتجعلنا جزءاً من ركام الماضي البائد.",
    choices: [
      { text: "النهاية: مطحنة الموت الفرعونية", nextScene: 'game_over_heart' }
    ]
  },
  press_crescent: {
    id: 'press_crescent',
    text: "بفضل التوجيه الدقيق من الشيخ حسنين، تحسست بأصابع يرتجف منها العرق البارد الجدار الأيمن حتى عثرت على نقش الهلال الغائر بدقة. ضغطت عليه بكامل ثقل جسدي. وفجأة، دار حجر ضخم في الجدار ليفتح خلفي تماماً مخرجاً سرياً يتدفق منه تيار هواء نقي ومنعش! قفزت من خلاله لأجد نفسي في فناء المقابر الخارجي الهادئ تحت حراسة النجوم والضوء الفضي، ناجياً بذكاء وعلم وبحث حثيث!",
    background: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "نجوت بأعجوبة من انطباق جدران المقبرة بالضغط على نقش الهلال الذي أرشدني إليه الشيخ حسنين حارس المقابر.",
    choices: [
      { text: "النهاية السعيدة: النجاة بالمنطق وحكمة البحث", nextScene: 'start' }
    ]
  },
  match_light: {
    id: 'match_light',
    text: "أشعلت عود الثقاب. الضوء الضئيل كشف عن جدران مغطاة برموز غريبة. وفي الزاوية، رأيت عزت.. كان جالساً يحدق في الفراغ، وعيناه بيضاوان تماماً. 'لقد تأخرت يا رفعت.. لقد استيقظت.'",
    background: "https://images.unsplash.com/photo-1505635552518-3448ff116af3?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "أشعلت عود ثقاب ليكشف لي عن عزت الجالس بعيون بيضاء ميتة، ينذرني بأن 'الكيان' قد استيقظ من مرقده بالفعل.",
    choices: [
      { text: "أحاول إيقاظ عزت", nextScene: 'wake_ezzat' },
      { text: "أبحث عن مخرج آخر بسرعة", nextScene: 'find_exit' }
    ]
  },
  wake_ezzat: {
    id: 'wake_ezzat',
    text: "لمست كتفه.. فذابت ملابسه وجسده كالغبار. لم يكن عزت.. كان وهماً. فجأة، شعرت بيد باردة تمسك بكاحلي من تحت الأرض.",
    background: "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "لمست كتف عزت ليتفتت كالغبار في وهم مرعب، بينما امتدت يد باردة كالموت من باطن الأرض لتمسك كاحلي.",
    choices: [
      { text: "النهاية: المقبرة تبتلعك", nextScene: 'game_over_heart' }
    ]
  },
  find_exit: {
    id: 'find_exit',
    text: "وجدت فجوة صغيرة في السقف. تسلقت بجنون، أظافري تتمزق على الحجر. خرجت إلى ضوء القمر.. كفر علوان كانت صامتة تماماً. عزت لم يخرج أبداً. عدت للقاهرة، لكنني لم أعد رفعت إسماعيل الذي أعرفه.",
    background: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "تسلمت فجوة السقف بجلدي الممزق لأخرج وحيداً لضوء القمر تاركاً عزت بالداخل. نجوت، لكن روحي بقيت محطمة للأبد.",
    choices: [
      { text: "النهاية: ناجٍ وحيد.. ومحطم", nextScene: 'start' }
    ]
  },
  window_horror: {
    id: 'window_horror',
    text: "فتحت النافذة.. لم يكن هناك شيء سوى الفراغ. لكن عندما نظرت للأسفل، رأيت نفسي أقف في الشارع، أنظر للأعلى وألوح بيدي بابتسامة مرعبة. ثم بدأت 'أنا' التي بالأسفل في التسلق.. بسرعة غير بشرية.",
    background: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "فتحت النافذة لأشاهد نفسي أقف بالأسفل ملوحاً بابتسامة مرعبة ويبدأ بالتسلق نحوي بسرعة خارقة للطبيعة.",
    choices: [
      { text: "النهاية: مواجهة الذات المظلمة", nextScene: 'game_over_heart' }
    ]
  },
  gather_info: {
    id: 'gather_info',
    text: "ذهبنا لبيت عزت. فتح كتاباً قديماً مغطى بالجلد. 'هذه تعويذة الحماية يا رفعت. يجب أن نحفظها قبل الدخول.'",
    background: "https://images.unsplash.com/photo-1519074063912-ad2a602159d7?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "قررت جمع المعلومات ببيت عزت أولاً. عثرنا على كتاب قديم وتلوت تعويذة حماية منيعة لردع قوى المقبرة الكامنة.",
    choices: [
      { 
        text: "نحفظ التعويذة وندخل المقبرة", 
        nextScene: 'inside_tomb_protected',
        action: (state) => ({
          ...state,
          inventory: state.inventory.includes('تعويذة حماية') ? state.inventory : [...state.inventory, 'تعويذة حماية']
        })
      }
    ]
  },
  inside_tomb_protected: {
    id: 'inside_tomb_protected',
    text: "دخلنا المقبرة. عندما حاول الباب الانغلاق، رددنا التعويذة معاً. الضوء المنبعث من الكلمات أوقف الوحش الكامن في الظلال. نجونا.. هذه المرة.",
    background: "https://images.unsplash.com/photo-1505635552518-3448ff116af3?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "دخلنا المقبرة وحينما كاد الباب ينغلق، رددنا التعويذة معاً لينبثق ضوء بدد قوى الظلام وينقذ أرواحنا الهشة.",
    choices: [
      { text: "النهاية: انتصار العلم والإيمان", nextScene: 'start' }
    ]
  },
  game_over_heart: {
    id: 'game_over_heart',
    text: "سقطت على الأرض. نظارتي الطبية تكسرت وتناثرت شظاياها بجانبي. هكذا تنتهي أسطورة رفعت إسماعيل.. بموت مفاجئ وممل في ممر شقته بسبب قلبه الواهن. (انتهت اللعبة)",
    background: "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?q=80&w=1920&auto=format&fit=crop",
    journalEntry: "استسلم قلبي الواهن للرعب والموت في ممر شقتي البارد. تكسرت نظارتي الطبية وانتهت رحلتي القصيرة لمواجهة الغامض.",
    choices: [
      { text: "حاول مرة أخرى", nextScene: 'start' }
    ]
  }
};
