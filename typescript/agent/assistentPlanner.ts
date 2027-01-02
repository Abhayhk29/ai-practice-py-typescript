import OpenAI from "openai";
import dotenv from "dotenv";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { getCurrentTime, generateRandomPassword, rollDice } from './tools.ts'
import { chooseTools }  from './planner.ts'


dotenv.config();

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

async function main(): Promise<void> {
  while (true) {
    const userInput: string = await rl.question("\nYou: ");

    if (["exit", "quit"].includes(userInput.toLowerCase())) {
      console.log("Exiting the AI Assistant. Goodbye!");
      break;
    }

    const toolName = await chooseTools(userInput);
    let result = '';
    if (toolName === "get_current_time") {
      result = getCurrentTime();
    } else if (toolName === "roll_dice") {
      result = rollDice().toString();
    } else if (toolName === "generate_password") {
      result = generateRandomPassword();
    } else {
        result = "No tool required."
    }

    const prompt = `You are an AI assistant. The user has requested to use the tool '${toolName}' with the result: ${result}. answer the user naturally.`;

    try {
      const response = await client.chat.completions.create({
        model: process.env.MODEL!,
        messages: [
            {"role": "system", "content": "You are an AI assistant that provides responses based on the tool's output."},
            { role: "user", content: prompt },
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