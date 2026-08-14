import dotenv from "dotenv";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import {
  MessagesPlaceholder,
  ChatPromptTemplate,
} from "@langchain/core/prompts";
import { RunnableSequence } from "@langchain/core/runnables";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { HumanMessage, AIMessage } from "@langchain/core/messages";

dotenv.config();

/**
 * Example: Conversation with Memory
 * This demonstrates how to maintain conversation history and context.
 */
async function memoryConversationExample() {
  // Get API key from environment
  const apiKey = process.env.GOOGLE_API_KEY;
  console.log(`🔑 Using API Key: ${apiKey?.substring(0, 10)}...`);

  const model = new ChatGoogleGenerativeAI({
    modelName: "gemini-flash-latest",
    temperature: 0.7,
    apiKey: apiKey, // Explicitly using the API key
  });

  // Create a prompt template with message history placeholder
  const prompt = ChatPromptTemplate.fromMessages([
    [
      "system",
      "You are a helpful assistant. Help the user with their questions.",
    ],
    new MessagesPlaceholder("chat_history"),
    ["human", "{input}"],
  ]);

  // Create the chain
  const chain = prompt
    .pipe(model)
    .pipe(new StringOutputParser());

  // Initialize conversation history
  const chatHistory: any[] = [];

  // First user message
  console.log("User: Tell me about TypeScript");
  chatHistory.push(new HumanMessage("Tell me about TypeScript"));

  let response = await chain.invoke({
    input: "Tell me about TypeScript",
    chat_history: chatHistory,
  });

  console.log("Assistant:", response);
  chatHistory.push(new AIMessage(response));

  // Second user message
  console.log("\nUser: What are the key benefits?");
  chatHistory.push(new HumanMessage("What are the key benefits?"));

  response = await chain.invoke({
    input: "What are the key benefits?",
    chat_history: chatHistory,
  });

  console.log("Assistant:", response);
}

// Run the example
memoryConversationExample().catch(console.error);
