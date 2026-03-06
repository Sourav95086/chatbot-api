require("dotenv").config();
const express = require("express");
const cors = require("cors");
const Groq = require("groq-sdk");

const app = express();

app.use(express.json());
app.use(cors());

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

app.post("/chat", async (req, res) => {

  const userMessage = req.body.message;

  try {

    const chatCompletion = await groq.chat.completions.create({
  messages: [
    {
      role: "user",
      content: userMessage
    }
  ],
  model: "llama-3.1-8b-instant"
});

    const reply = chatCompletion.choices[0].message.content;

    res.json({ reply });

  } catch (error) {

    console.log(error);
    res.status(500).json({
      error: "AI request failed"
    });

  }

});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});