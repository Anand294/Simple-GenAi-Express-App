# LangChain Node.js Application

A TypeScript-based Express.js server with LangChain integration for Google Gemini AI. Build powerful AI applications with REST APIs.

## Features

- 🚀 Express.js REST API server
- 🤖 LangChain integration with Google Gemini AI
- 💬 Chat endpoints with conversation memory
- ❓ Q&A endpoints with context-based answers
- 🔗 Chain composition and prompt templating
- 📝 TypeScript support with strict type checking
- 🔌 CORS enabled for cross-origin requests
- 📊 Batch processing for Q&A

## Prerequisites

- Node.js 16+ (v18+ recommended)
- npm or yarn
- Google API key (get it from [Google AI Studio](https://makersuite.google.com/app/apikey))

## Setup

1. **Install dependencies**

```bash
npm install
```

2. **Configure environment variables**

Create `.env` File  and add your API keys:

Edit `.env` and add your Google API key:

```
GOOGLE_API_KEY=your-google-api-key-here
```

Get your Google API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

## Project Structure

```
src/
├── index.ts              # Server entry point
├── server.ts             # Express server setup
└── routes/
    ├── chat.ts           # Chat endpoints
    └── qa.ts             # Q&A endpoints
```

## Available Commands

### Development

```bash
# Run with hot reload (requires tsx)
npm run dev

# Build
npm run build

# Start production server
npm start
```

## Examples

See API Endpoints section above for complete endpoint documentation and usage examples.

## Dependencies

- `@langchain/core` - Core LangChain types and interfaces
- `@langchain/google-genai` - Google Gemini LLM integration
- `@langchain/community` - Community integrations (loaders, tools, etc.)
- `dotenv` - Environment variable management
- `express` - Web framework (optional, for APIs)

## Environment Variables

| Variable           | Description                          | Required |
| ------------------ | ------------------------------------ | -------- |
| `GOOGLE_API_KEY` | Your Google Gemini API key           | Yes      |
| `NODE_ENV`       | Environment (development/production) | No       |
| `PORT`           | Server port (default: 3000)          | No       |

## Troubleshooting

### "Cannot find module" errors

```bash
npm install
```

### API key errors

Ensure `GOOGLE_API_KEY` is set in `.env`:

```bash
echo "GOOGLE_API_KEY=your-key-here" > .env
```

Get your key from [Google AI Studio](https://makersuite.google.com/app/apikey)

### TypeScript compilation errors

```bash
npm run build
```

## Next Steps

1. Explore the `src/examples/` directory
2. Modify examples for your use case
3. Create new chains and prompts
4. Integrate with Express.js for APIs
5. Add vector stores for retrieval augmented generation
6. Build agents for autonomous tasks

## Resources

Google Gemini API](https://ai.google.dev/)

- [Google AI Studio](https://makersuite.google.com/app/apikey
- [LangChain Docs](https://js.langchain.com/)
- [OpenAI API](https://platform.openai.com/docs)
- [LangChain GitHub](https://github.com/langchain-ai/langchainjs)

## License

ISC

## Author

Anand Kumar
