import OpenAI from "openai";


const client = new OpenAI({
   baseURL:"http://localhost:11434/v1",
    apiKey:"ollama"
});

// const rsponse = await client.embeddings.create({
//     model:"nomic-embed-text",
//     input:"python code for embedding, and then use it for retrieval"
// });


// const output = rsponse.data[0].embedding;

// console.log("Embedding output:", output);
// console.log("Embedding length:", output.length);
// console.log("Embedding type:", typeof output);

// all embbeding the same vector that is 768 in case of nomic-embed-text model, and the output is an array of numbers.

export async function getEmbedding(text: string): Promise<number[]> {
    const response = await client.embeddings.create({
        model: "nomic-embed-text",
        input: text,
    });

    return response.data[0].embedding;
}