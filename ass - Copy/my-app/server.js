import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";
dotenv.config({ path: 'C:\\Users\\ranid\\Desktop\\ass\\my-app\\.env.local' });
// console.log("Loaded env:", process.env);

const app = express();

// ✅ Enable CORS before any routes
app.use((req, res, next) => {
  console.log("Incoming request:", req.method, req.url);
  next();
});


app.use(cors({
  origin: "http://localhost:5173", // frontend URL
  methods: ["GET", "POST"],
  credentials: true
}));
app.use(express.json());

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
// console.log("OpenAI key loaded:", !!process.env.OPENAI_API_KEY);

app.get("/test", (req, res) => {
  console.log("Test route hit");
  res.json({ message: "Server is working" });
});
app.post("/score", async (req, res) => {
  console.log("Score route hit");
  console.log("Request body:", req.body);

  const { question, answer } = req.body;
  if (!question || !answer) return res.status(400).json({ error: "Missing question or answer" });

  try {
    const prompt = `
Question: ${question}
Candidate Answer: ${answer}
Give a numeric score between 0 and 1 and a short summary.
Respond only in JSON: { "score": 0.0-1.0, "summary": "..." }
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [{ role: "user", content: prompt }],
    });

    console.log("GPT response:", completion.choices[0].message.content);

    let result = { score: 0, summary: "" };
    try {
      result = JSON.parse(completion.choices[0].message.content);
    } catch (err) {
      console.error("Failed to parse JSON:", err);
      result.summary = completion.choices[0].message.content; // fallback
    }

    res.json(result);
  } catch (err) {
    console.error("AI scoring error:", err);
    res.status(500).json({ error: "AI scoring failed" });
  }
});



const PORT = process.env.PORT || 5176;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
