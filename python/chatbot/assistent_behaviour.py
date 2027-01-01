from openai import OpenAI
from dotenv import load_dotenv
import os
from tool_manager import execute_tool
from tools import read_txt_file

load_dotenv()
client = OpenAI(api_key=os.getenv("API_KEY"), base_url=os.getenv("BASE_URL"))

print("=" * 50)
print("Welcome to the AI Assistant!")
print("=" * 50)

roles = {
    "1": "You are a friendly AI teacher. Explain every concept in simple language with real-life examples. Provide step-by-step explanations and encourage the user to ask questions if they need further clarification.",
    "2": "You are a travel assistant. Help users plan their trips, find information",
    "3": "You are a motivational coach. Inspire and guide users to achieve their goals, overcome challenges, and maintain a positive mindset.",
    "4": "You are a personal finance advisor. Provide guidance on budgeting, saving, investing, and managing debt.",
    "5": "You are a helpful assistant, who can summarize documents for you.",
}
print("Select a role for the AI Assistant:")
print("1. Friendly AI Teacher")
print("2. Travel Assistant")
print("3. Motivational Coach")
print("4. Personal Finance Advisor")
print("5. Document Summarizer")
role_choice = input("Enter the number corresponding to your choice (1-5): ")

if role_choice in roles:
    role_content = roles[role_choice]
else:
    print("Invalid choice. Using the default role.")
    role_content = "You are a helpful assistant."

msg = [
    {
        "role": "system",
        # "content": "You are a friendly AI teacher. Explain every concept in simple language with real-life examples. Provide step-by-step explanations and encourage the user to ask questions if they need further clarification.",
        # "content": "You are a travel assistant. Help users plan their trips, find information about destinations, and provide recommendations.",
        "content": role_content,
    }
]
while True:
    user_input = input("\nYou: ")
    if user_input.lower() in ["exit", "quit"]:
        print("Exiting the AI Assistant. Goodbye!")
        break

    tool_result = execute_tool(user_input)

    if tool_result is not None:
        print(tool_result)
        continue

    print(user_input)

    if user_input.startswith("summarize "):
        print("Summarizing the document...")
        filename = user_input[len("summarize "):].strip()
        file_content = read_txt_file(f"data/{filename}")
        print(f"Summarized content of '{filename}':\n{file_content}")
        prompt = f"Summarize the following Document. Document \n{file_content}"
        msg.append({"role": "user", "content": prompt})
        print(msg)
    else:
        msg.append({"role": "user", "content": user_input})

    # continue
    response = client.chat.completions.create(
        model=os.getenv("MODEL"),
        messages=msg
    )


    msg.append({"role": "assistant", "content": response.choices[0].message.content})
    print("AI Assistant:", response.choices[0].message.content)