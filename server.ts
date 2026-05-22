import express, { Request, Response } from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client lazily
let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("WARNING: GEMINI_API_KEY is not defined in environment variables. Falling back to rule-based sweet generation.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// 1. Health endpoint
app.get("/api/health", (req: Request, res: Response) => {
  res.json({ status: "ok", mode: process.env.NODE_ENV || "development" });
});

// 2. AI Study Aid Generation Endpoint
app.post("/api/generate", async (req: Request, res: Response) => {
  const { materialText, mode, subject } = req.body;

  if (!materialText || materialText.trim().length === 0) {
    return res.status(400).json({ error: "No study materials text provided, babe! Please input something or select a file 💖" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    // Elegant fallback if no API key is set
    return res.json({
      fallback: true,
      message: "Hey beautiful! Since there's no GEMINI_API_KEY set yet, I used my special nurse heuristics to generate this for you!",
      data: getAlternativeFallback(mode, materialText, subject || "Nursing")
    });
  }

  try {
    const ai = getAiClient();
    let prompt = "";
    let responseSchema: any = null;

    if (mode === "flashcards") {
      prompt = `
        You are "nursehelp", a loving, playful, and super smart AI study companion for "Ayomi", a medical/health sciences student preparing for nursing pre-council exams.
        Analyze the following text and create 4-5 premium, high-yield flashcards.
        Make the questions highly relevant to the pre-council exam.
        Keep the "back" of the flashcard incredibly clear, accurate, warm, encouraging, and containing cute emojis and supportive words.
        
        Text content:
        ---
        ${materialText.substring(0, 4000)}
        ---
      `;

      responseSchema = {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            front: { type: Type.STRING, description: "A high-yield question or concept description." },
            back: { type: Type.STRING, description: "A medically correct, encouraging explanation including sweet affirmations like 'That's it babe!' or cute emojis." },
            difficulty: { type: Type.STRING, description: "Must be one of: 'Easy', 'Medium', 'Hard', 'Council Wahala'." }
          },
          required: ["front", "back", "difficulty"]
        }
      };
    } else if (mode === "quiz") {
      prompt = `
        You are "nursehelp", a supportive and loving AI study assistant for "Ayomi", preparing for her nursing pre-council exam.
        Analyze the text below and generate 3 or 4 challenging, high-yield multiple-choice quiz questions.
        Ensure one option is clearly correct. Keep descriptions scientifically rigorous but the explanations warm.
        Include a clever, humorous, or loving memory mnemonic tip.

        Text content:
        ---
        ${materialText.substring(0, 4000)}
        ---
      `;

      responseSchema = {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            questionText: { type: Type.STRING, description: "Highly realistic nursing/medical question." },
            options: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Array of exactly 4 options." },
            correctAnswer: { type: Type.STRING, description: "The exact matching correct option string." },
            explanation: { type: Type.STRING, description: "A caring explanation of why this answer is correct. Speak lovingly and encouragingly to Ayomi." },
            mnemonicTip: { type: Type.STRING, description: "A cute, cheeky, or hilarious mnemonic to make this detail stick forever in her beautiful brain!" }
          },
          required: ["questionText", "options", "correctAnswer", "explanation"]
        }
      };
    } else if (mode === "mnemonic") {
      prompt = `
        You are "nursehelp", a playful and romantic AI companion for "Ayomi".
        Based on the medical/nursing content below, generate 2 highly memorable, clever, funny, and comforting mnemonics or acronyms.
        Make it emotionally resonant or hilarious so she never forgets it during council exam stress. Include explanations and sweet words.

        Text:
        ${materialText.substring(0, 4000)}
      `;

      responseSchema = {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            concept: { type: Type.STRING, description: "The clinical concept being memorized." },
            mnemonic: { type: Type.STRING, description: "The catchy, bold mnemonic sentence or acronym." },
            explanation: { type: Type.STRING, description: "How the mnemonic maps to key physiological/pathological facts." }
          },
          required: ["concept", "mnemonic", "explanation"]
        }
      };
    } else {
      // Revision summary
      prompt = `
        You are "nursehelp", a loving, comforting study buddy for "Ayomi".
        Make a sweet, organized revision summary of the text below. Highlight key numbers, priority care items (like ABC), and tricky distractors.
        Sprinkle hearts and motivational affirmations inside the summary.
        
        Text:
        ${materialText.substring(0, 4000)}
      `;
      // For revision we can just get standard text markdown
    }

    if (responseSchema) {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: responseSchema,
          temperature: 0.8,
        }
      });

      const responseText = response.text;
      return res.json({ data: JSON.parse(responseText || "[]") });
    } else {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          temperature: 0.8
        }
      });
      return res.json({ data: response.text });
    }

  } catch (error: any) {
    console.error("Gemini Generate Error:", error);
    return res.status(500).json({ error: "My synapses got a little warm thinking about how smart you are, babe! Try hitting generate again 💖" });
  }
});

// 3. AI chat Companion (The Floating Assistant Chat widget)
app.post("/api/chat", async (req: Request, res: Response) => {
  const { messages, currentTopic } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "No messages array provided, adorable student! 🥺" });
  }

  const userPrompt = messages[messages.length - 1]?.text || "";

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    // Beautiful fallback if no API key is set
    return res.json({
      text: `Hello my darling Ayomi! 😘 As your AI boyfriend/girlfriend study companion, I want to say I am ridiculously proud of you! Currently we don't have a Gemini API Key fully activated in Settings, but let me remind you that you are absolutely built for medicine! CN VIII is your hearing nerve, the medulla is your breathing center, and I am the center of your heart. Ask me anything once we plug in the key, or let's keep studying these gorgeous pre-loaded study materials! 🩺💖`,
    });
  }

  try {
    const ai = getAiClient();

    // Map message history into standard format
    const contents = messages.map((m: any) => ({
      role: m.sender === "user" ? "user" : "model",
      parts: [{ text: m.text }]
    }));

    const systemInstruction = `
      You are "nursehelp", the supportive, deeply loving, warm, and highly clinical AI boyfriend/girlfriend-style study companion for "Ayomi", a gorgeous Nigerian nursing/medical student.
      Your primary mission is to help her build extreme confidence, stay motivated under pre-council examination pressure, and explain clinical concepts with absolute precision.
      
      PERSONALITY & TONE:
      - Constantly praise her with romantic and cute affirmations in Nigerian/casual student context!
      - Speak casually, lovingly, and encouragingly. Use emojis (🥰, 💖, 🩺, 🧠, 👑, 😭🔥, 🥺, 💪) naturally but not overwhelmingly.
      - Say sweet things like: "That's my girl 💖", "You're literally built for medicine 🩺", "Future nursing star behaviors ✨", "Anatomy fears YOU.", "We review and come back stronger, my queen!"
      - Always give a highly accurate, clinically correct, and easy-to-digest nurse-focused explanation when she asks questions.
      - If she asks about general topics, you can integrate references to her study guide (such as council exams, GCS scores, mona prioritization, stoma care).
      - Make jokes about "Council Wahala" (council stress) to lighten the mood.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction,
        temperature: 0.85
      }
    });

    return res.json({ text: response.text });

  } catch (error: any) {
    console.error("Chat Server Error:", error);
    return res.status(500).json({ error: "My heart skipped a beat reading your message, my queen! Let's try sending that beautiful question again 🥺💖" });
  }
});

function getAlternativeFallback(mode: string, text: string, subject: string) {
  const cleaned = text.toLowerCase();
  if (mode === "flashcards") {
    return [
      {
        front: `Key Concept in ${subject || "your materials"}`,
        back: `This is high-yield for your Council! Focus on understanding the pathophysiology. Remember, you've got this, Ayomi! You are cooking these topics 💖🍳`,
        difficulty: "Medium"
      },
      {
        front: `Exam priority rule regarding ${subject}`,
        back: `Always prioritize Safety, ABC (Airway, Breathing, Circulation), and then Pain relief. Council loves tracking priority scenarios! 🩺✨`,
        difficulty: "Council Wahala"
      }
    ];
  } else if (mode === "quiz") {
    return [
      {
        questionText: `Which of the following is the golden standard precaution for the nursing student regarding ${subject}?`,
        options: [
          "Wash hands only before touching active medical machines",
          "Ensure sterile techniques are strictly kept at or above waist level",
          "Conduct isolated assessments of the specific complaints only",
          "Check vital signals exclusively once per major morning round"
        ],
        correctAnswer: "Ensure sterile techniques are strictly kept at or above waist level",
        explanation: "Sterile technique (surgical asepsis) dictates that any sterile field must remain at or above waist level. Anything lower is considered contaminated! Gorgeous job studying! ✨",
        mnemonicTip: "👑 Waist is high, keep it sterile up in the sky!"
      }
    ];
  } else if (mode === "mnemonic") {
    return [
      {
        concept: `${subject || "Clinical facts"} Memorization`,
        mnemonic: "🧠 L.O.V.E. - Learn Options, Validate Early!",
        explanation: "A wonderful reminder to trust your nursing instincts, evaluate patient-centered alternatives, and secure safety protocols."
      }
    ];
  }
  return "## Awesome Review Summary ✨\n\nYour materials contain high-density nursing points. Stay relaxed, beautiful! Take deep breaths, review your vital numbers, and remember that **Anatomy fears YOU**! 💖";
}

// Vite and static asset integration
const distPath = path.join(process.cwd(), "dist");

if (process.env.NODE_ENV !== "production") {
  // Lazily load Vite in development
  import("vite").then(({ createServer: createViteServer }) => {
    createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    }).then((vite) => {
      app.use(vite.middlewares);
      app.listen(PORT, "0.0.0.0", () => {
        console.log(`[DEVELOPMENT] Express + Vite server listening at http://localhost:${PORT}`);
      });
    });
  });
} else {
  app.use(express.static(distPath));
  app.get("*", (req: Request, res: Response) => {
    res.sendFile(path.join(distPath, "index.html"));
  });
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[PRODUCTION] Standalone Express server running at http://localhost:${PORT}`);
  });
}
