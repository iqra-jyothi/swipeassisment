
// import OpenAI from "openai";

// const openai = new OpenAI({
//   apiKey: import.meta.env.VITE_OPENAI_API_KEY,
// });

// export async function POST(request) {
//   try {
//     const { question, answer } = await request.json();

//     const prompt = `
// Question: ${question}
// Candidate Answer: ${answer}
// Give a numeric score between 0 and 1 and a short summary for the answer.
// Respond in JSON format: { "score": 0.0-1.0, "summary": "..." }
//     `;

//     const completion = await openai.chat.completions.create({
//       model: "gpt-4",
//       messages: [{ role: "user", content: prompt }],
//     });

//     const content = completion.choices[0].message.content;

//     let result = { score: 0, summary: "" };
//     try {
//       result = JSON.parse(content);
//     } catch (err) {
//       console.error("Failed to parse AI response:", err);
//     }

//     return new Response(JSON.stringify(result), { status: 200 });
//   } catch (err) {
//     console.error("AI scoring failed:", err);
//     return new Response(JSON.stringify({ score: 0, summary: "" }), { status: 500 });
//   }
// // }import OpenAI from "openai";


// const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// export default async function handler(req, res) {
//   if (req.method !== "POST") {
//     return res.status(405).json({ error: "Method not allowed" });
//   }

//   try {
//     const { question, answer } = req.body;

//     const prompt = `
//     Question: ${question}
//     Candidate Answer: ${answer}
//     Give a numeric score between 0 and 1 and a short summary for the answer.
//     Respond in JSON format: { "score": 0.0-1.0, "summary": "..." }
//     `;

//     const completion = await openai.chat.completions.create({
//       model: "gpt-4",
//       messages: [{ role: "user", content: prompt }],
//     });

//     const content = completion.choices[0].message.content;

//     let result = { score: 0, summary: "" };
//     try {
//       result = JSON.parse(content);
//     } catch (err) {
//       console.error("Failed to parse AI response:", err);
//     }

//     res.status(200).json(result);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "AI scoring failed" });
//   }
// }
