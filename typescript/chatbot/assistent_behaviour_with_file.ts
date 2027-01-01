import OpenAI from "openai";
import dotenv from "dotenv";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import type { ChatCompletionMessageParam } from "openai/resources/chat/completions";
import { executeTool } from "./tool_manager.ts";

dotenv.config();

function requireEnv(name: string): string {
    const value = process.env[name];

    if (!value) {
        throw new Error(`Missing environment variable: ${name}`);
    }

    return value;
}

const client = new OpenAI({
    apiKey: requireEnv("API_KEY"),
    baseURL: process.env.BASE_URL,
});

const rl = readline.createInterface({
    input,
    output,
});

const roles: Record<string, string> = {
    "1": "You are a friendly AI teacher.",
    "2": "You are a travel assistant.",
    "3": "You are a motivational coach.",
    "4": "You are a personal finance advisor.",
    "5": "You are a document reader.",
};

async function main(): Promise<void> {
    try {
        console.log("Select a role for the AI Assistant:");
        console.log("1. Friendly AI Teacher");
        console.log("2. Travel Assistant");
        console.log("3. Motivational Coach");
        console.log("4. Personal Finance Advisor");
        console.log("5. Document Reader");

        const roleChoice = await rl.question(
            "Enter the number corresponding to your choice (1-5): "
        );

        const roleContent =
            roles[roleChoice.trim()] ?? "You are a helpful assistant.";

        console.log("=".repeat(50));
        console.log("Welcome to the AI Assistant!");
        console.log("=".repeat(50));


        const msg: ChatCompletionMessageParam[] = [
            { role: "system", content: roleContent },
        ];

        while (true) {
            const userInput = await rl.question("\nYou: ");

            if (["exit", "quit"].includes(userInput.trim().toLowerCase())) {
                console.log("Exiting the AI Assistant. Goodbye!");
                break;
            }

            if (!userInput.trim()) {
                continue;
            }

            const toolExecutionResult = executeTool(userInput);
            if(toolExecutionResult !== null && !userInput.includes('summarize')) {
                console.log("Tool executed successfully.    " + toolExecutionResult);
                continue;
      
            } else {
                console.log("No tool matched the input. Proceeding with AI Assistant.");
            }

            
            if(userInput.includes('summarize') || userInput.includes('summary')) {
                msg.push({ role: "system", content: toolExecutionResult + " Please tell who has told this statement and what is the summary of this statement." });
            }else{
                msg.push({ role: "user", content: userInput });
            }

            try {
                const response = await client.chat.completions.create({
                    model: requireEnv("MODEL"),
                    messages: msg,
                });

                const answer =
                    response.choices[0]?.message?.content ?? "";

                console.log("AI Assistant:", answer);

                msg.push({
                    role: "assistant",
                    content: answer,
                });
            } catch (error) {
                msg.pop();
                console.error("Error:", error);
            }
        }
    } finally {
        rl.close();
    }
}

main().catch(console.error);