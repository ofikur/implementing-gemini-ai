import 'dotenv/config';
import express from 'express';
import multer from 'multer';
import fs from 'fs/promises';
import { GoogleGenAI } from '@google/genai';

const app = express();
const upload = multer();
const ai = new GoogleGenAI(process.env.GEMINI_API_KEY);

const GEMINI_MODEL = "gemini-2.5-flash";
app.use(express.json());

// endpoint generate text
app.post('/generate-text', async (req, res) => {
  const { prompt } = req.body;
  try {
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
    });
    res.status(200).json({ result: response.text });
  } catch (e) {
    console.log(e);
    res.status(500).json({ message: e.message });
  }
});

// endpoint generate from image
app.post('/generate-from-image', upload.single("image"), async (req, res) => {
  const { prompt } = req.body;
  const imageFile = req.file;
  if (!imageFile) {
    return res.status(400).json({ message: "No image file uploaded." });
  }
  try {
    const base64Image = imageFile.buffer.toString('base64');
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: [
        { text: prompt },
        {
          inlineData: {
            mimeType: imageFile.mimetype,
            data: base64Image,
          },
        },
      ],
    });
    res.status(200).json({ result: response.text });
  } catch (e) {
    console.log(e);
    res.status(500).json({ message: e.message });
  }
});

// endpoint generate from document
app.post('/generate-from-document', upload.single("document"), async (req, res) => {
  const { prompt } = req.body;
  const documentFile = req.file;
  if (!documentFile) {
    return res.status(400).json({ message: "No document file uploaded." });
  }
  try {
    const base64Document = documentFile.buffer.toString('base64');
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: [
        { text: prompt },
        {
          inlineData: {
            mimeType: documentFile.mimetype,
            data: base64Document,
          },
        },
      ],
    });
    res.status(200).json({ result: response.text });
  } catch (e) {
    console.log(e);
    res.status(500).json({ message: e.message });
  }
});

// endpoint generate from audio
app.post('/generate-from-audio', upload.single("audio"), async (req, res) => {
  const { prompt } = req.body;
  const audioFile = req.file;
  if (!audioFile) {
    return res.status(400).json({ message: "No audio file uploaded." });
  }
  try {
    const base64Audio = audioFile.buffer.toString('base64');
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: [
        { text: prompt },
        {
          inlineData: {
            mimeType: audioFile.mimetype,
            data: base64Audio,
          },
        },
      ],
    });
    res.status(200).json({ result: response.text });
  } catch (e) {
    console.log(e);
    res.status(500).json({ message: e.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server ready on http://localhost:${PORT}`);
});