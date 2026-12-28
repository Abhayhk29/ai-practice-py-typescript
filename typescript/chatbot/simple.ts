import "dotenv/config";
import OpenAI from "openai";

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

const client = new OpenAI({
  apiKey: requireEnv("API_KEY"),
  baseURL: process.env.BASE_URL,
});

const response = await client.chat.completions.create({
  model: requireEnv("MODEL"),
  messages: [
    { role: "system", content: "You are a helpful assistant." },
    { role: "user", content: "Write a poem about AI." },
  ],
});

const content = response.choices[0]?.message.content;
if (content === null || content === undefined) {
  throw new Error("The API returned no assistant message.");
}

console.log(content);