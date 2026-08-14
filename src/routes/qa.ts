import { Router, Request, Response } from "express";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";

const router = Router();

// Get API key from environment variables
const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

if (!GOOGLE_API_KEY) {
  console.warn("⚠️ WARNING: GOOGLE_API_KEY is not set in environment variables!");
}

// Lazy initialize model to ensure API key is loaded
let model: ChatGoogleGenerativeAI | null = null;

function getModel() {
  if (!model) {
    console.log("🔑 Initializing ChatGoogleGenerativeAI with API key...");
    model = new ChatGoogleGenerativeAI({
      modelName: "gemini-flash-latest",
      temperature: 0.5,
      apiKey: GOOGLE_API_KEY, // Explicitly passing the API key
    });
    console.log("✅ Model initialized successfully with API key");
  }
  return model;
}

/**
 * POST /api/qa/ask
 * Ask a question based on provided context
 */
router.post("/ask", async (req: Request, res: Response) => {
  try {
    const { question, context } = req.body;

    if (!question) {
      return res.status(400).json({ error: "Question is required" });
    }

    if (!context) {
      return res.status(400).json({ error: "Context is required" });
    }

    const model = getModel();

    // Create a Q&A prompt template
    const prompt = ChatPromptTemplate.fromTemplate(`Context: {context}

Question: {question}

Answer the question based on the context provided. If the context doesn't contain the answer, say "I don't have this information in the provided context."

Answer:`);

    // Create the Q&A chain
    const chain = prompt.pipe(model).pipe(new StringOutputParser());

    const answer = await chain.invoke({
      context,
      question,
    });

    res.json({
      question,
      answer,
      model: "gemini-flash-latest",
    });
  } catch (error: any) {
    res.status(500).json({
      error: "Q&A request failed",
      message: error.message,
    });
  }
});

/**
 * POST /api/qa/batch
 * Ask multiple questions about the same context
 */
router.post("/batch", async (req: Request, res: Response) => {
  try {
    const { questions, context } = req.body;

    if (!questions || !Array.isArray(questions) || questions.length === 0) {
      return res.status(400).json({ error: "Questions array is required" });
    }

    if (!context) {
      return res.status(400).json({ error: "Context is required" });
    }

    const model = getModel();

    const prompt = ChatPromptTemplate.fromTemplate(`Context: {context}

Question: {question}

Answer the question based on the context provided. If the context doesn't contain the answer, say "I don't have this information in the provided context."

Answer:`);

    const chain = prompt.pipe(model).pipe(new StringOutputParser());

    const results = [];

    for (const question of questions) {
      const answer = await chain.invoke({
        context,
        question,
      });

      results.push({
        question,
        answer,
      });
    }

    res.json({
      questionCount: questions.length,
      results,
      model: "gemini-pro",
    });
  } catch (error: any) {
    res.status(500).json({
      error: "Batch Q&A request failed",
      message: error.message,
    });
  }
});

/**
 * POST /api/qa/extract
 * Extract information from context
 */
router.post("/extract", async (req: Request, res: Response) => {
  try {
    const { text, extractionPrompt } = req.body;

    if (!text) {
      return res.status(400).json({ error: "Text is required" });
    }

    const model = getModel();

    const defaultPrompt =
      extractionPrompt ||
      `Extract key information from the following text and provide a concise summary:

Text: {text}

Summary:`;

    const prompt = ChatPromptTemplate.fromTemplate(defaultPrompt);
    const chain = prompt.pipe(model).pipe(new StringOutputParser());

    const extraction = await chain.invoke({
      text,
    });

    res.json({
      extractedInfo: extraction,
      model: "gemini-flash-latest",
    });
  } catch (error: any) {
    res.status(500).json({
      error: "Extraction request failed",
      message: error.message,
    });
  }
});

export const qaRoutes = router;
