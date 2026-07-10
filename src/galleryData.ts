export interface GalleryItem {
  id: string;
  title: string;
  type: "مكان" | "شخصية" | "حدث";
  description: string;
  imageUrl: string;
  promptUsed: string;
}

export const GALLERY_ITEMS: Record<string, GalleryItem> = {
  manial_apartment: {
    id: "manial_apartment",
    title: "شقة المنيل القديمة",
    type: "مكان",
    description: "عرين الدكتور رفعت إسماعيل المتواضع.. الغبار، الكتب الطبية المكدسة، ورنين الهاتف المريب في منتصف الليل.",
    imageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=600&auto=format&fit=crop",
    promptUsed: "Imagen AI: A dimly lit vintage 1970s apartment in Cairo, dusty bookshelves overflowing with medical books, a rotary phone on a dark wooden table, soft golden lamp light casting spooky shadows, cinematic film grain, nostalgic 1970s color grading."
  },
  maggie_mackillop: {
    id: "maggie_mackillop",
    title: "ماجي ماكيلوب",
    type: "شخصية",
    description: "تلك الفتاة الاسكتلندية الرقيقة ذات العقل الراجح والعيون الصادقة.. رفيقة العقل والروح في أشد الليالي ظلمة.",
    imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop",
    promptUsed: "Imagen AI: A close-up portrait of a lovely Scottish woman with red hair and gentle warm eyes, wearing a vintage 1970s knit cardigan, soft retro studio portrait lighting, subtle film grain, nostalgic mood."
  },
  lucifer: {
    id: "lucifer",
    title: "الشر المتجسد (لوسيفر)",
    type: "شخصية",
    description: "خصمي الأزلي ومبعث الكوابيس المنهجية.. يرتدي ثوب العقلانية ويسخر من محاولاتي اليائسة لتفسير ألاعيبه علمياً.",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
    promptUsed: "Imagen AI: A dramatic dark portrait of an elegant mysterious gentleman in a charcoal vintage suit, intense shadowy gaze, half of his face obscured in heavy shadows, red neon ambient backlight, cinematic 1970s thriller movie screenshot."
  },
  ezzat: {
    id: "ezzat",
    title: "عزت شريف",
    type: "شخصية",
    description: "صديق قديم مرعوب يستغيث بي من مقبرة الكفر.. صوته يقطر رعباً يحمل نذير فاجعة لا يخطئه حدسي.",
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop",
    promptUsed: "Imagen AI: A terrified middle-aged Egyptian man holding a vintage rotary telephone receiver to his ear, sweating, looking behind in fear, dim flickering yellowish light, intense suspense expression, 1970s Egyptian drama aesthetic."
  },
  kafr_alwan: {
    id: "kafr_alwan",
    title: "كفر علوان المظلمة",
    type: "مكان",
    description: "الضباب يلف الكفر ككفن منسوج من الأساطير.. ممراتها الطينية تحتضن خفايا المجهول ووجوه أهلها مليئة بالوجل.",
    imageUrl: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=600&auto=format&fit=crop",
    promptUsed: "Imagen AI: An eerie old Egyptian rural village at night, narrow mud-brick alleyways shrouded in heavy mist, silhouette of traditional houses, a single flickering oil lantern casting cold long shadows, dark folk gothic style."
  },
  naddaha: {
    id: "naddaha",
    title: "النداهة (ساحرة الحقول)",
    type: "شخصية",
    description: "كيان ريفي ساحر وفاتن يقف عند ترعة الكفر.. ترتدي البياض وتهمس باسمي بصوت يشبه تماماً خطيبتي السابقة شيراز.",
    imageUrl: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=600&auto=format&fit=crop",
    promptUsed: "Imagen AI: A pale ethereal glowing beautiful woman in a long flowing vintage white dress, standing in the dense fog of tall cornfields near a calm dark Egyptian water canal, hauntingly beautiful, 1970s vintage horror photography."
  },
  village_cafe: {
    id: "village_cafe",
    title: "مقهى كفر علوان الشعبي",
    type: "مكان",
    description: "شاي صعيدي ثقيل، غيوم الدخان، والشيخ حسنين حارس المقابر يعبث بسبحته الطويلة باحثاً عن عقل يصدق قصصه الخارقة.",
    imageUrl: "https://images.unsplash.com/photo-1519074063912-ad2a602159d7?q=80&w=600&auto=format&fit=crop",
    promptUsed: "Imagen AI: Interior of a rustic, smoky Egyptian local village cafe in the 1970s, wood furniture, dim brass hanging oil lamps, steam rising from small glass cups of hot dark tea, mysterious elderly men talking, nostalgic cinematic style."
  },
  ancient_tomb: {
    id: "ancient_tomb",
    title: "المقبرة الأثرية",
    type: "مكان",
    description: "هواء ثقيل بعبق القرون الغابرة، ونقوش فرعونية غاضبة على الجدران الدامسة التي تتحرك لتطحن الفضوليين.",
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop",
    promptUsed: "Imagen AI: Moody mysterious interior of an ancient stone tomb in Egypt, dark shadows, hieroglyphs etched on crumbling stone walls, dust swirling in a tiny shaft of moonlight, eerie atmosphere, retro 1970s adventure movie."
  },
  secret_lab: {
    id: "secret_lab",
    title: "سرداب الغاز المهلوس",
    type: "مكان",
    description: "حيث تندمج الخرافة بالمؤامرة الكيميائية.. أجهزة وتقطير حديث بجانب تابوت فرعوني أسود ينفث غازاً أحمر مسموماً.",
    imageUrl: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?q=80&w=600&auto=format&fit=crop",
    promptUsed: "Imagen AI: A secret underground laboratory setup next to an ancient Egyptian sarcophagus, retro chemical glassware bubbling with glowing red vapors, dim green ambient lights, spooky 1970s science thriller aesthetic."
  },
  jathoum: {
    id: "jathoum",
    title: "الجاثوم الملعون",
    type: "شخصية",
    description: "شلل الكابوس الرهيب.. كيان مظلم كثيف يجلس بثقل خانق فوق صدري الواهن متغذياً على رعب عقلي الباطن.",
    imageUrl: "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?q=80&w=600&auto=format&fit=crop",
    promptUsed: "Imagen AI: A terrifying sleep paralysis entity, a massive dark shadowy creature with glowing white eyes sitting on the chest of a man sleeping in a vintage dark bedroom, surreal gothic horror, 1970s vintage illustration style."
  },
  
  // AI thematic templates for custom stories
  ai_mummy: {
    id: "ai_mummy",
    title: "المومياء واللعنة الفرعونية",
    type: "شخصية",
    description: "جسد محنط ينهض من التابوت الأسود مغطى بلعنة الدم القديمة، باحثاً عن أرواح الفضوليين.",
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop",
    promptUsed: "Imagen AI: A dusty ancient Egyptian mummy emerging from a dark stone sarcophagus, glowing green mystic aura, dark tomb background with spider webs, cinematic 1970s horror film scene."
  },
  ai_haunted_house: {
    id: "ai_haunted_house",
    title: "فيلا ملعونة أو قصر غامض",
    type: "مكان",
    description: "جدران عتيقة تحتفظ بصرخات الماضي، ونوافذ مظلمة تتحدث بهمس غير مسموع عند منتصف الليل.",
    imageUrl: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=600&auto=format&fit=crop",
    promptUsed: "Imagen AI: A gothic abandoned mansion in Maadi Cairo under a full moon, dark tall trees, heavy ground fog, one window glowing with cold blue supernatural light, vintage horror aesthetic."
  },
  ai_train: {
    id: "ai_train",
    title: "محطة قطار مهجورة",
    type: "مكان",
    description: "تذكرة مجانية للمجهول.. قطار بخاري قديم يصل في موعد غير مدرج بجدول البشر، تلفه سحب الضباب الكثيف.",
    imageUrl: "https://images.unsplash.com/photo-1515165504669-423040038743?q=80&w=600&auto=format&fit=crop",
    promptUsed: "Imagen AI: An old rusty Egyptian steam locomotive arriving at an abandoned desert railway station covered in dense thick fog at night, dim iron lanterns, spooky silent cinematic mood."
  },
  ai_mystery: {
    id: "ai_mystery",
    title: "ظاهرة خارقة للمألوف",
    type: "حدث",
    description: "كابوس أو ظاهرة ميتافيزيقية مجهولة تتحدى تفسيراتي العلمية وتضع تماسك قلبي الضعيف على المحك.",
    imageUrl: "https://images.unsplash.com/photo-1519074063912-ad2a602159d7?q=80&w=600&auto=format&fit=crop",
    promptUsed: "Imagen AI: A mysterious dark cloaked figure holding an antique glass oil lantern walking down a foggy, narrow old Cairo alleyway at midnight, cinematic retro photography style."
  }
};

/**
 * Resolves the appropriate gallery item ID based on the scene ID or content
 */
export const getGalleryItemForScene = (
  sceneId: string, 
  sceneText?: string, 
  sceneTitle?: string
): GalleryItem => {
  // Preset Naddaha scenes
  if (["start", "stay_home", "ignore_phone", "lock_door", "ghost_encounter", "prepare_defense", "bathroom_horror", "escape_apartment", "window_horror"].includes(sceneId)) {
    return GALLERY_ITEMS.manial_apartment;
  }
  if (["friend_maggie", "maggie_travels"].includes(sceneId)) {
    return GALLERY_ITEMS.maggie_mackillop;
  }
  if (["enemy_lucifer"].includes(sceneId)) {
    return GALLERY_ITEMS.lucifer;
  }
  if (["phone_call"].includes(sceneId)) {
    return GALLERY_ITEMS.ezzat;
  }
  if (["travel_to_village", "village_fields", "resist_naddaha", "smash_speaker", "glasses_naddaha", "maggie_naddaha_save"].includes(sceneId)) {
    return GALLERY_ITEMS.kafr_alwan;
  }
  if (["follow_naddaha", "escape_naddaha"].includes(sceneId)) {
    return GALLERY_ITEMS.naddaha;
  }
  if (["village_cafe", "drink_tea", "spy_look", "village_cafe_back", "ask_jathoum", "bribe_hassanein", "persuade_hassanein"].includes(sceneId)) {
    return GALLERY_ITEMS.village_cafe;
  }
  if (["inside_tomb", "feel_walls", "feel_walls_death", "press_crescent", "match_light", "wake_ezzat", "find_exit", "gather_info", "inside_tomb_protected"].includes(sceneId)) {
    return GALLERY_ITEMS.ancient_tomb;
  }
  if (["secret_catacomb", "gather_gas", "escape_gas_success", "escape_gas_fail", "burn_notes"].includes(sceneId)) {
    return GALLERY_ITEMS.secret_lab;
  }
  if (["iron_hatch", "jathoum_amulet", "save_father_notes", "jathoum_will", "jathoum_death"].includes(sceneId)) {
    return GALLERY_ITEMS.jathoum;
  }

  // Dynamic AI stories content-based routing
  const textLower = ((sceneText || "") + " " + (sceneTitle || "")).toLowerCase();
  
  if (textLower.includes("مومياء") || textLower.includes("سقارة") || textLower.includes("فرعون") || textLower.includes("موت") || textLower.includes("جسد") || textLower.includes("ساركوفاج")) {
    return GALLERY_ITEMS.ai_mummy;
  }
  if (textLower.includes("جاثوم") || textLower.includes("كابوس") || textLower.includes("شلل") || textLower.includes("نوم")) {
    return GALLERY_ITEMS.jathoum;
  }
  if (textLower.includes("فيلا") || textLower.includes("قصر") || textLower.includes("بيت") || textLower.includes("شقة") || textLower.includes("منزل") || textLower.includes("المعادي")) {
    return GALLERY_ITEMS.ai_haunted_house;
  }
  if (textLower.includes("قطار") || textLower.includes("محطة") || textLower.includes("بنها") || textLower.includes("سكة")) {
    return GALLERY_ITEMS.ai_train;
  }
  if (textLower.includes("النداهة") || textLower.includes("حقول") || textLower.includes("ترعة")) {
    return GALLERY_ITEMS.naddaha;
  }

  return GALLERY_ITEMS.ai_mystery;
};
