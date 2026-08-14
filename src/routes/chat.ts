import { Router, Request, Response } from "express";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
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
      temperature: 0.7,
      apiKey: GOOGLE_API_KEY, // Explicitly passing the API key
    });
    console.log("✅ Model initialized successfully with API key");
  }
  return model;
}

/**
 * POST /api/chat/simple
 * Simple chat completion endpoint
 */
router.post("/simple", async (req: Request, res: Response) => {
  try {
    const { message, systemMessage } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const system = systemMessage || "You are a helpful assistant.";
    console.log("\n📨 Chat Request Received:");
    console.log(`   System: ${system}`);
    console.log(`   User Message: ${message}`);
    
    try {
      const model = getModel();
      console.log("⏳ Sending request to Gemini API...");
      
      const response = await model.invoke([
        new SystemMessage(system),
        new HumanMessage(message),
      ]);
      
      console.log("✅ Response received from Gemini API");
      console.log(`   Response: ${response.content}`);
      
      res.json({
        userMessage: message,
        assistantMessage: response.content,
        model: "gemini-pro",
      });
    } catch (apiError: any) {
      console.error("❌ Error from Gemini API:");
      console.error(`   Error Name: ${apiError.name}`);
      console.error(`   Error Message: ${apiError.message}`);
      console.error(`   Error Details:`, apiError);
      
      throw apiError;
    }
  } catch (error: any) {
    console.error("🔴 Final Error Handler:");
    console.error(`   Status: ${error.status || 'Unknown'}`);
    console.error(`   Message: ${error.message}`);
    console.error(`   Full Error:`, error);
    
    res.status(500).json({
      error: "Chat request failed",
      message: error.message,
    });
  }
});

/**
 * POST /api/chat/history
 * Chat with conversation history
 */
router.post("/history", async (req: Request, res: Response) => {
  try {
    const { currentMessage, history, systemMessage } = req.body;

    if (!currentMessage) {
      return res.status(400).json({ error: "Current message is required" });
    }

    const system = systemMessage || "You are a helpful assistant.";
    const model = getModel();

    // Build message array from history
    const messages: any[] = [new SystemMessage(system)];

    // Add conversation history
    if (history && Array.isArray(history)) {
      for (const msg of history) {
        if (msg.role === "user") {
          messages.push(new HumanMessage(msg.content));
        } else if (msg.role === "assistant") {
          messages.push({ type: "ai", content: msg.content });
        }
      }
    }

    // Add current message
    messages.push(new HumanMessage(currentMessage));

    const response = await model.invoke(messages);

    res.json({
      currentMessage,
      assistantMessage: response.content,
      model: "gemini-pro",
      historyLength: history?.length || 0,
    });
  } catch (error: any) {
    res.status(500).json({
      error: "Chat history request failed",
      message: error.message,
    });
  }
});

/**
 * POST /api/chat/chain
 * Chat using prompt chains
 */
router.post("/chain", async (req: Request, res: Response) => {
  try {
    const { template, variables } = req.body;

    if (!template || !variables) {
      return res
        .status(400)
        .json({ error: "Template and variables are required" });
    }

    const model = getModel();
    const prompt = ChatPromptTemplate.fromTemplate(template);
    const chain = prompt.pipe(model).pipe(new StringOutputParser());

    const result = await chain.invoke(variables);

    res.json({
      template,
      variables,
      result,
      model: "gemini-flash-latest",
    });
  } catch (error: any) {
    res.status(500).json({
      error: "Chain request failed",
      message: error.message,
    });
  }
});

export const chatRoutes = router;
