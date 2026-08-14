import { Router, Request, Response } from "express";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HumanMessage } from "@langchain/core/messages";

const router = Router();

/**
 * GET /api/health/test
 * Test if the API key is working
 */
router.get("/test", async (req: Request, res: Response) => {
  try {
    console.log("\n🧪 Testing Gemini API Connection...");

    const apiKey = process.env.GOOGLE_API_KEY;
    console.log(`🔑 API Key Status: ${apiKey ? "SET" : "NOT SET"}`);
    console.log(`   API Key (truncated): ${apiKey?.substring(0, 20)}...`);

    if (!apiKey) {
      return res.status(500).json({
        status: "FAILED",
        reason: "GOOGLE_API_KEY not set in environment",
      });
    }

    console.log("⏳ Initializing model...");
    const model = new ChatGoogleGenerativeAI({
      modelName: "gemini-flash-latest",
      temperature: 0.5,
      apiKey: apiKey,
    });

    console.log("⏳ Sending test request to Gemini API...");
    const testResponse = await model.invoke([
      new HumanMessage("Say 'Hello' in 2 words only."),
    ]);

    console.log("✅ API Connection Successful!");
    console.log(`   Response: ${testResponse.content}`);

    res.json({
      status: "SUCCESS",
      message: "Gemini API is working correctly",
      apiKeyStatus: "SET",
      modelResponse: testResponse.content,
    });
  } catch (error: any) {
    console.error("❌ API Connection Test Failed:");
    console.error(`   Error: ${error.message}`);
    console.error(`   Details:`, error);

    res.status(500).json({
      status: "FAILED",
      reason: error.message,
      errorType: error.name,
      suggestions: [
        "1. Verify GOOGLE_API_KEY is set in .env file",
        "2. Check if the API key is valid and not expired",
        "3. Ensure you have API quota remaining",
        "4. Try getting a new API key from: https://makersuite.google.com/app/apikey",
      ],
    });
  }
});

/**
 * GET /api/health/status
 * Get server health status
 */
router.get("/status", (req: Request, res: Response) => {
  const apiKey = process.env.GOOGLE_API_KEY;

  res.json({
    status: "OK",
    timestamp: new Date().toISOString(),
    environment: {
      nodeEnv: process.env.NODE_ENV,
      port: process.env.PORT,
      apiKeyConfigured: !!apiKey,
      apiKeyTruncated: apiKey ? `${apiKey.substring(0, 20)}...` : "NOT SET",
    },
  });
});

export const healthRoutes = router;
