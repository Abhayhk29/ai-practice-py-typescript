import {loadDocuments , type FileData} from './retriever.ts';
import { cosineSimilarity } from './similarity.ts';
import { OpenAI } from 'openai';
import { getEmbedding } from './embedding.ts';
import dotenv from "dotenv";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

dotenv.config();

let documents: FileData[] = await loadDocuments("./initial-rag/knowledge");
let documentEmbeddings: Record<string, number[]> = {};

for (const document of documents) {
    const embedding = await getEmbedding(JSON.stringify(document) ?? "");
    documentEmbeddings[document.name] = embedding;
}


// console.log("Document embeddings loaded:", documentEmbeddings);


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

    const userEmbedding = await getEmbedding(userInput);
    console.log("User embedding:", userEmbedding);

    let bestScore = -1;
    let bestDocument = "";

    for (const [name, embedding] of Object.entries(documentEmbeddings)) {
        console.log(`Comparing with document: ${name}`);
        // console.log("Document embedding:", embedding);
        const score = cosineSimilarity(userEmbedding, embedding);
        if (score > bestScore) {
            bestScore = score;
            bestDocument = name;
        }
    }
    
    const content = documents.find((document) => document.name === bestDocument);
    if (!content) {
      console.error(`Could not find document: ${bestDocument}`);
      continue;
    }

    console.log(content);
    console.log(`Best matching document: ${bestDocument} with score: ${bestScore}`);

    const prompt = `Answer the question based on the following document content:\n\n${content.content}\n\nQuestion: ${userInput}\nAnswer:`;

    try {
      const response = await client.chat.completions.create({
        model: process.env.MODEL!,
        messages: [
          { role: "system", content: "Answer only from the provided context." },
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


