import express from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK safely
// We lazy-initialize it or check the API key on request to prevent startup crash if undefined
let aiClient: GoogleGenAI | null = null;

function getGeminiClient() {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("WARNING: GEMINI_API_KEY is not defined in environment variables.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key || "",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Interactive AI Legend Generator Endpoint
app.post("/api/generate-story", async (req, res) => {
  try {
    const { prompt, history, choiceTaken } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "الرجاء تحديد تفاصيل الأسطورة أولاً." });
    }

    const ai = getGeminiClient();
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ 
        error: "مفتاح API الخاص بـ Gemini غير مهيأ. يرجى تهيئته في الإعدادات." 
      });
    }

    // Build the instruction and content
    let userPrompt = "";
    if (!history || history.length === 0) {
      // First generation
      userPrompt = `الأسطورة المطلوبة: ${prompt}\n\nابدأ الفصل الأول من المغامرة التفاعلية. صغ الفقرة الأولى واعرض خيارين تاليين.`;
    } else {
      // Continuation of history
      userPrompt = `الأسطورة المطلوبة: ${prompt}\n\n`;
      userPrompt += `تاريخ الأحداث السابقة:\n`;
      history.forEach((step: any, index: number) => {
        userPrompt += `الفصل ${index + 1}: ${step.text}\n`;
        userPrompt += `الخيار الذي اتخذه اللاعب: ${step.choiceText}\n\n`;
      });
      if (choiceTaken) {
        userPrompt += `الخيار الأخير المختار الآن: ${choiceTaken.text}\n\n`;
        userPrompt += `اكتب الفصل التالي بناءً على هذا الخيار الأخير. إذا كان هذا هو الوقت المناسب لإنهاء القصة (نهاية مأساوية بسبب قلب رفعت أو نجاة عقلانية)، حدد ذلك واجعل "isEnding" قيمتها true.`;
      } else {
        userPrompt += `اكتب الفصل التالي بناءً على المسار المذكور أعلاه.`;
      }
    }

    const systemInstruction = `أنت الكاتب الراحل العظيم د. أحمد خالد توفيق، تكتب فصلاً تفاعلياً جديداً لقصة من سلسلة "ما وراء الطبيعة".
بطل الرواية هو الدكتور رفعت إسماعيل: طبيب أمراض دم مصري عجوز، نحيف، ضعيف القلب والجسد، مدخن شره لسجائر كليوباترا، متوجس، جبان لكنه شجاع عند الضرورة، يسخر من الخوارق ويحاول دائماً تفسيرها علمياً أو طبياً بأسلوبه الساخر المتشكك المألوف.

أنت تكتب باللغة العربية الفصحى الراقية الممزوجة بالعامية المصرية في حوارات رفعت مع نفسه.
يجب أن تحتوي الفقرة النصية (text) على نكهة رفعت الساخرة وملاحظاته حول ضعف صحته، وضيق تنفسه الوجودي، وسخافة المغامرة التي ورط نفسه بها.

يجب أن تعود بالرد بصيغة JSON حصراً مطابقة للمخطط التالي:
{
  "title": "عنوان الأسطورة المبتكر بأسلوب الكاتب (مثلاً: أسطورة شبح رمسيس)",
  "text": "الفقرة السردية بأسلوب رفعت إسماعيل الساخر والمخيف والمثير (حوالي 4-6 جمل)",
  "choices": [
    {
      "text": "الخيار التفاعلي الأول العقلاني أو الفضولي لرفعت (مثلاً: أتحقق من مصدر الصوت بنظارتي السميكة)",
      "id": "choice_1",
      "statsImpact": { "health": 0, "sanity": -10 }
    },
    {
      "text": "الخيار التفاعلي الثاني المتهور أو المهرب (مثلاً: أشعل سيجارة كليوباترا مهدئة وأتراجع ببطء)",
      "id": "choice_2",
      "statsImpact": { "health": -5, "sanity": 15 }
    }
  ],
  "journalEntry": "عبارة قصيرة ساخرة يسجلها رفعت في مذكراته تلخص ما جرى في هذا المشهد باختصار شديد.",
  "isEnding": false, // اجعلها true إذا كان هذا الفصل هو الفصل النهائي للقصة (سواء انتصار أو موت)
  "endingType": "none" // يمكن أن تكون "success" للنهاية السعيدة أو "death" للموت السريري أو "none" للاستمرار
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            text: { type: Type.STRING },
            journalEntry: { type: Type.STRING },
            isEnding: { type: Type.BOOLEAN },
            endingType: { 
              type: Type.STRING, 
              enum: ["success", "death", "none"] 
            },
            choices: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  text: { type: Type.STRING },
                  id: { type: Type.STRING },
                  statsImpact: {
                    type: Type.OBJECT,
                    properties: {
                      health: { type: Type.INTEGER },
                      sanity: { type: Type.INTEGER }
                    },
                    required: ["health", "sanity"]
                  }
                },
                required: ["text", "id", "statsImpact"]
              }
            }
          },
          required: ["title", "text", "choices", "journalEntry", "isEnding", "endingType"]
        }
      }
    });

    const resultText = response.text || "{}";
    const resultJson = JSON.parse(resultText);

    res.json(resultJson);
  } catch (error: any) {
    console.error("Gemini Story Generation Error:", error);
    res.status(500).json({ 
      error: "فشل جيميناي في صياغة الأسطورة. يرجى التحقق من الاتصال والمحاولة مرة أخرى.",
      details: error.message 
    });
  }
});

// Setup Vite Dev Middleware or Static File Serving
const startServer = async () => {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware mounted.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving compiled static assets from dist/ folder.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Full-Stack Server] Running on http://localhost:${PORT}`);
  });
};

startServer().catch((err) => {
  console.error("Failed to start full-stack server:", err);
});
