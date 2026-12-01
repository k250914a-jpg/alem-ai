import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));

const PORT = process.env.PORT || 3000;

const ai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.get("/", (req, res) => {
  res.json({
    name: "ALEM AI",
    status: "online",
    message: "ALEM AI сервері жұмыс істеп тұр!"
  });
});

app.get("/api/health", (req, res) => {
  res.json({ ok: true, service: "ALEM AI" });
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "Сұрақ енгізіңіз"
      });
    }

    if (message.length > 8000) {
      return res.status(400).json({
        error: "Сұрақ тым ұзын"
      });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        error: "ЖИ API кілті әлі қосылмаған"
      });
    }

    const response = await ai.responses.create({
      model: "gpt-4.1-mini",
      instructions:
        "Сен ALEM AI атты ақылды көмекшісің. " +
        "Қазақ тілінде түсінікті әрі пайдалы жауап бер.",
      input: message
    });

    res.json({
      success: true,
      answer: response.output_text
    });

  } catch (error) {
    console.error("AI Error:", error.message);

    res.status(500).json({
      error: "ЖИ серверінде қате пайда болды"
    });
  }
});

app.listen(PORT, () => {
  console.log("ALEM AI сервері іске қосылды: " + PORT);
});
