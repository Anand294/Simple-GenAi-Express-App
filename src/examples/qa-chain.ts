import dotenv from "dotenv";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";

dotenv.config();

/**
 * Example: Question Answering Chain
 * This demonstrates how to create a Q&A chain that can answer questions
 * about provided context.
 */
async function qaChainExample() {
  // Get API key from environment
  const apiKey = process.env.GOOGLE_API_KEY;
  console.log(`🔑 Using API Key: ${apiKey?.substring(0, 10)}...`);

  const model = new ChatGoogleGenerativeAI({
    modelName: "gemini-flash-latest",
    temperature: 0.5,
    apiKey: apiKey, // Explicitly using the API key
  });

  // Create a prompt template for Q&A
  const prompt = ChatPromptTemplate.fromTemplate(`Context: {context}

Question: {question}

Answer the question based on the context provided. If the context doesn't contain the answer, say "I don't have this information in the provided context."

Answer:`);

  // Create the Q&A chain
  const chain = prompt
    .pipe(model)
    .pipe(new StringOutputParser());

  // Example context and questions
  const context = `
    LangChain is a framework for developing applications powered by language models.
    It enables applications that are:
    - Data-aware: connect a language model to other sources of data
    - Agentic: allow a language model to interact with its environment
    
    The main value props of LangChain are:
    1. Components: abstractions for working with language models
    2. Chains: assembled components to accomplish specific tasks
    3. Agents: allow language models to make decisions about what actions to take
  `;

  const questions = [
    "What is LangChain?",
    "What are the main value propositions?",
    "How many components does LangChain have?",
  ];

  console.log("=== Q&A Chain Example ===\n");

  for (const question of questions) {
    console.log(`Q: ${question}`);
    const answer = await chain.invoke({
      context: context,
      question: question,
    });
    console.log(`A: ${answer}\n`);
  }
}

// Run the example
qaChainExample().catch(console.error);
