import OpenAI from "openai";
import dotenv from "dotenv";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import type { ChatCompletionMessageParam } from "openai/resources/chat/completions";


dotenv.config();

console.log(process.env.API_KEY);

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

const client = new OpenAI({
  apiKey: process.env.API_KEY,
  baseURL: process.env.BASE_URL,
});

const rl = readline.createInterface({
  input,
  output,
});



console.log("=".repeat(50));
console.log("Welcome to the AI Assistant!");
console.log("=".repeat(50));

const msg : ChatCompletionMessageParam[] = [{role: "system", content: "You are a friendly AI teacher. Explain every concept in simple language with real-life examples. Provide step-by-step explanations and encourage the user to ask questions if they need further clarification."}];
// const response = await client.chat.completions.create({
//     model: process.env.MODEL,
//     messages: [
//         { role: "user", content: "Write a poem about AI." },
//     ],
// }); 

// const response = await client.chat.completions.create({
//   model: requireEnv("MODEL"),
//   messages: [
//     { role: "user", content: "Write a poem about AI." },
//   ],
// });


async function main(): Promise<void> {
  while (true) {
    const userInput: string = await rl.question("\nYou: ");

    if (["exit", "quit"].includes(userInput.toLowerCase())) {
      console.log("Exiting the AI Assistant. Goodbye!");
      break;
    }

    msg.push({ role: "user", content: userInput });
    try {
      const response = await client.chat.completions.create({
        model: process.env.MODEL!,
        messages : msg!
      });

      msg.push({ role: "assistant", content: response.choices[0]?.message?.content || "" });

      console.log(
        "AI Assistant:",
        response.choices[0]?.message?.content
      );
    } catch (error) {
      console.error("Error:", error);
    }
  }

  rl.close();
}


main()


// AS WE KNOW when we are chatting and the size of memory become big then we need do something
// because context is limited.
// so before sending to the mode we can do following things
// Conversation Summarization: Periodically summarize the conversation to reduce its length while retaining essential information. This can be done by sending a request to the model to generate a summary of the conversation so far.
// Sliding Window Approach: Instead of sending the entire conversation history, maintain a sliding window of the most recent messages. For example, you can keep only the last N messages (e.g., last 10 messages) and discard older ones. This way, the model focuses on the most relevant context.
// Vector Embeddings and Retrieval: Store the conversation history in a vector database and retrieve relevant context based on the current user input. This allows you to provide the model with contextually relevant information without sending the entire conversation history.
// long-term Memory Storage: Store important information from the conversation in a separate long-term memory storage (e.g., a database). When needed, retrieve relevant information from this storage and provide it to the model as context.
// Knowledge Distillation: If the conversation contains repetitive or redundant information, you can distill the knowledge into a more concise format. This can involve extracting key points or summarizing repeated information to reduce the overall context size.
