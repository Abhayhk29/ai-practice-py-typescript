import OpenAI from "openai";
import dotenv from "dotenv";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";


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

    try {
      const response = await client.chat.completions.create({
        model: process.env.MODEL!,
        messages: [
          // { role: "system", content: "You are a helpful assistant." },
          { role: "user", content: userInput },
        ],
      });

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