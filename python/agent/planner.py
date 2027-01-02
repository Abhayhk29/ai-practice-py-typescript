from openai import OpenAI
from dotenv import load_dotenv
import os

load_dotenv()

client = OpenAI(api_key=os.getenv("API_KEY"), base_url=os.getenv("BASE_URL"))


def choose_tool(user_input):
    planner_prompt = f"""
            You are an AI planner that decides which tool to use based on the user's input.
            Available tools:
            1. get_current_time: Use this tool to get the current time. The user will provide a command in the format "get_current_time".
            2. roll_dice: Use this tool to roll a dice. The user will provide a command in the format "roll_dice".
            3.generate_password: Use this tool to generate a secure password. The user will provide a command in the format "generate_password".
            Your task is to analyze the user's input and decide which tool is most appropriate for the given input. If no tool is required, respond with "No tool required".
            user_input: {user_input}
            Respond with the tool name only, without any additional text or explanation.
            """

    response = client.chat.completions.create(
        model=os.getenv("MODEL"),
        messages=[
            {"role": "system", "content": "You are an AI planner that decides which tool to use based on the user's input."},
            {"role": "user", "content": planner_prompt},
        ],
    )

    tool_name = response.choices[0].message.content.strip()
    return tool_name
    