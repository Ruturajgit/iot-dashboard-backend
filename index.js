import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// 🔹 Root route
app.get("/", (req, res) => {
  res.send("IoT Prediction API is Running ✅");
});

// 🔹 AI Prediction route
app.post("/predict", async (req, res) => {
  try {
    const { history } = req.body;

    // Simple AI prediction logic using OpenAI
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are an AI that predicts next 12 months of IoT power data (Voltage, Current, Power, kWh, Amount). Return realistic numeric JSON."
          },
          {
            role: "user",
            content: `Based on the following historical IoT data, predict next 12 months: ${JSON.stringify(history)}`
          }
        ],
      }),
    });

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Prediction failed" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
