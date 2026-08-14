import dotenv from "dotenv";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { RunnablePassthrough } from "@langchain/core/runnables";

dotenv.config();

/**
 * Example: Basic LLM Chain
 * This demonstrates how to create a simple chain with a prompt template,
 * LLM, and output parser.
 */
async function basicChainExample() {
  // Get API key from environment
  const apiKey = process.env.GOOGLE_API_KEY;
  console.log(`🔑 Using API Key: ${apiKey?.substring(0, 10)}...`);

  const model = new ChatGoogleGenerativeAI({
    modelName: "gemini-flash-latest",
    temperature: 0.7,
    apiKey: apiKey, // Explicitly using the API key
  });

  // Create a prompt template
  const prompt = ChatPromptTemplate.fromTemplate(
    `You are an expert programmer.
    Write a brief explanation of the following concept: {topic}
    
    Keep your response to 2-3 sentences.`
  );

  // Create a chain: prompt -> model -> output parser
  const chain = prompt
    .pipe(model)
    .pipe(new StringOutputParser());

  // Run the chain
  const result = await chain.invoke({
    topic: "Asynchronous programming in JavaScript",
  });

  console.log("Explanation:");
  console.log(result);
}

// Run the example
basicChainExample().catch(console.error);
