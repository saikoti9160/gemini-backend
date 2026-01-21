const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

const app = express();
app.use(cors()); // In production, restrict this to your extension ID
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// server.js
const model = genAI.getGenerativeModel({ 
  model: "gemini-3-flash-preview",
  generationConfig: {
    responseMimeType: "application/json", 
    temperature: 1.0,
    thinkingConfig: {
      includeThoughts: false,
      thinkingLevel: "MINIMAL"
    }
  }
});

app.post('/api/group-tabs', async (req, res) => {
  try {
    const result = await model.generateContent(req.body.prompt);
    res.json(JSON.parse(result.response.text()));
  } catch (error) {
    console.error("Gemini Error:", error);
    res.status(500).json({ error: "AI processing failed" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server live on http://localhost:${PORT}`));
