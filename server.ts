import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini safely
let ai: GoogleGenAI | null = null;
try {
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey) {
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        }
      }
    });
  } else {
    console.warn("⚠️ GEMINI_API_KEY is not defined in the environment. AI options will fall back to simulated strategic profiles.");
  }
} catch (error) {
  console.error("Failed to initialize GoogleGenAI client:", error);
}

// REST API for Gunsmith Analysis
app.post("/api/gunsmith/analyze", async (req, res) => {
  const { weaponName, category, baseStats, selectedAttachments, playstyle } = req.body;

  if (!weaponName) {
    return res.status(400).json({ error: "Weapon name is required." });
  }

  const playstyleText = playstyle || "Balanced / General Ranked play";

  const attachmentsChain = selectedAttachments && Object.keys(selectedAttachments).length > 0
    ? Object.entries(selectedAttachments)
        .map(([slot, attName]) => `- **${slot}**: ${attName}`)
        .join("\n")
    : "No attachments chosen (Iron Sights Base Weapon).";

  // If Gemini API is not initialized or fails, provide a quick tactical fallback
  if (!ai) {
    console.warn("Gemini Client not ready. Sending detailed mock tactical profile.");
    return res.json({
      buildName: `${weaponName} "Titan" Operator`,
      matchRating: 82,
      tierRating: "A",
      summary: `This is a robust custom loadout for the ${weaponName} ${category}, custom configured for: "${playstyleText}". Although the AI Advisor is offline, standard tactical profiles suggest prioritizing mobility enhancements and recoil control.`,
      pros: [
        "Consistent mid-range threat profiles.",
        "Solid handling accuracy over iron-sights standard."
      ],
      cons: [
        "Slightly increased sprint-to-fire delay.",
        "Marginal recoil control penalty when moving rapidly."
      ],
      alternativeAttachments: [
        "OWC Laser - Tactical as replacement for Laser slot.",
        "Granulated Grip Tape as replacement for Rear Grip slot."
      ],
      recommendedPerks: ["Lightweight (Red)", "Toughness (Green)", "Dead Silence (Blue)"],
      playstyleScore: {
        cqb: 7,
        range: 8,
        speed: 6,
        stealth: 7
      }
    });
  }

  try {
    const prompt = `
      You are a world-class Call of Duty: Mobile (CODM) Legendary Tier champion, esports coordinator, and Gunsmith statistician.
      Analyze the following custom weapon build:
      
      WEAPON: ${weaponName} (${category})
      BASE STATS: Accuracy: ${baseStats.accuracy}, Damage: ${baseStats.damage}, Mobility: ${baseStats.mobility}, Range: ${baseStats.range}, Control: ${baseStats.control}, Fire Rate: ${baseStats.fireRate}
      
      SELECTED ATTACHMENTS:
      ${attachmentsChain}
      
      USER PLAYSTYLE FOR COMBAT:
      "${playstyleText}"
      
      Provide a highly customized, authentic military strategic analysis in your reply. Use actual CODM mechanical knowledge (such as ADS speed, flinch resistance, bullet-spread accuracy, hipfire spread, and wall penetration limits).
      Your response MUST match the requested response schema exactly.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are the ultimate Call of Duty: Mobile Gunsmith AI companion. Provide highly technical and authentic e-sports meta-tier recommendations based on weapon statistics and mechanics. Always evaluate the synergy between selected attachments and the user's specific playstyle.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            buildName: {
              type: Type.STRING,
              description: "A cool, aggressive tactical combat build name for this loadout (e.g. 'M13 CQB Phantom' or 'DLQ Ghost Piercer')."
            },
            matchRating: {
              type: Type.INTEGER,
              description: "Snyergy rating from 0 to 100 on how perfect this build matches the specified player combat playstyle."
            },
            tierRating: {
              type: Type.STRING,
              description: "Metagame Tier for this build. S, A, B, or C."
            },
            summary: {
              type: Type.STRING,
              description: "A compact, highly specialized 2-3 sentence strategic critique explaining why the attachments work well together or create dynamic problems."
            },
            pros: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of 2-3 genuine mechanical advantages (e.g. 'Improved ADS Speed by ~14%', 'Silenced radar presence')."
            },
            cons: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of 1-2 mechanical disadvantages brought on by the attachments (e.g. 'High Flinch penalty', 'Strafing speed decay')."
            },
            alternativeAttachments: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of 2 tactical attachment suggestions to elevate the builds synergy further."
            },
            recommendedPerks: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of 3 recommended player Perks (Red, Green, Blue) that synergize perfectly with this weapon build."
            },
            playstyleScore: {
              type: Type.OBJECT,
              properties: {
                cqb: { type: Type.INTEGER, description: "Close quarters suitability score from 0 to 10" },
                range: { type: Type.INTEGER, description: "Long range stability suitability score from 0 to 10" },
                speed: { type: Type.INTEGER, description: "Mobility and ADS Speed score from 0 to 10" },
                stealth: { type: Type.INTEGER, description: "Stealth and silencer rating score from 0 to 10" }
              },
              required: ["cqb", "range", "speed", "stealth"]
            }
          },
          required: [
            "buildName",
            "matchRating",
            "tierRating",
            "summary",
            "pros",
            "cons",
            "alternativeAttachments",
            "recommendedPerks",
            "playstyleScore"
          ]
        },
      }
    });

    const textResponse = response.text;
    if (textResponse) {
      const parsedData = JSON.parse(textResponse.trim());
      return res.json(parsedData);
    } else {
      throw new Error("No response text returned from Gemini");
    }

  } catch (error) {
    console.error("Gemini Gunsmith API Error:", error);
    res.status(500).json({ error: "Failed to perform tactical AI analysis on weapon stats." });
  }
});

// Setup server handlers based on environment
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Vite Dev Middleware Configuration
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite dev middleware mounted.");
  } else {
    // Serve Static Build Files in Production
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`CODM Intel Server booted on port ${PORT}`);
  });
}

startServer();
