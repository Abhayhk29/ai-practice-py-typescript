from openai import OpenAI
from dotenv import load_dotenv
import os
from planner import choose_tool
from tools import (get_current_time, roll_dice, generate_random_password)
load_dotenv()


client = OpenAI(api_key=os.getenv("API_KEY"), base_url=os.getenv("BASE_URL"))


print("=" * 50)
print("Welcome to the AI Planner!")
print("=" * 50)

while True:
    user_input = input("\nYou: ")
    if user_input.lower() in ["exit", "quit"]:
        print("Exiting the AI Planner. Goodbye!")
        break

    tool_name = choose_tool(user_input)

    if tool_name == "get_current_time":
        result = get_current_time()
    elif tool_name == "roll_dice":
        result = roll_dice()
    elif tool_name == "generate_password":
        result = generate_random_password()
    else:
        result = "No tool required."


    prompt = f"You are an AI assistant. The user has requested to use the tool '{tool_name}' with the result: {result}. answer the user naturally."


    response = client.chat.completions.create(
        model=os.getenv("MODEL"),
        messages=[
            {"role": "system", "content": "You are an AI assistant that provides responses based on the tool's output."},
            {"role": "user", "content": prompt},
        ],
    )
    print(f"AI Planner: {response.choices[0].message.content}")