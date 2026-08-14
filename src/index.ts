import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Get the directory of the current file
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from project root (one level up from dist)
const envPath = path.resolve(__dirname, "..", ".env");
console.log(`📁 Attempting to load .env from: ${envPath}`);

const dotenvResult = dotenv.config({ path: envPath });

if (dotenvResult.error) {
  console.error(`❌ Error loading .env: ${dotenvResult.error}`);
} else {
  console.log(`✅ Successfully loaded .env`);
  console.log(`✅ GOOGLE_API_KEY present: ${!!process.env.GOOGLE_API_KEY}`);
}

import { app, PORT } from "./server.js";

// Start the Express server
app.listen(PORT, () => {
  console.log(`
    ╔════════════════════════════════════════╗
    ║  LangChain Gemini AI Express Server    ║
    ╚════════════════════════════════════════╝

    🚀 Server is running on http://localhost:${PORT}
    
    📚 API Endpoints:
       • GET  /                           - API Info
       • GET  /health                     - Basic Health Check
       • GET  /api/health/status          - Detailed Status
       • GET  /api/health/test            - Test Gemini API Connection
       • POST /api/chat/simple            - Simple Chat
       • POST /api/chat/history           - Chat with History
       • POST /api/chat/chain             - Chain-based Chat
       • POST /api/qa/ask                 - Q&A Single
       • POST /api/qa/batch               - Q&A Batch
       • POST /api/qa/extract             - Extract Information

    🧪 Quick Test:
       curl http://localhost:${PORT}/api/health/test

    📖 Documentation: Check README.md for examples
    🔑 API Key: Ensure GOOGLE_API_KEY is set in .env
  `);
});

