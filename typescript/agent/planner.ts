import OpenAI from "openai";
import dotenv from "dotenv";


dotenv.config();

const client = new OpenAI({
  apiKey: process.env.API_KEY,
  baseURL: process.env.BASE_URL,
});


export async function chooseTools(user_input: string) {
   const planner_prompt : string = `
            You are an AI planner that decides which tool to use based on the user's input.
            Available tools:
            1. get_current_time: Use this tool to get the current time. The user will provide a command in the format "get_current_time".
            2. roll_dice: Use this tool to roll a dice. The user will provide a command in the format "roll_dice".
            3.generate_password: Use this tool to generate a secure password. The user will provide a command in the format "generate_password".
            Your task is to analyze the user's input and decide which tool is most appropriate for the given input. If no tool is required, respond with "No tool required".
            user_input: ${user_input}
            Respond with the tool name only, without any additional text or explanation.
            `

    const response = await client.chat.completions.create({
        model: process.env.MODEL!,
        messages: [
            {"role": "system", "content": "You are an AI planner that decides which tool to use based on the user's input."},
            {"role": "user", "content": planner_prompt },
        ],
    });
    return response.choices[0]?.message?.content;
}