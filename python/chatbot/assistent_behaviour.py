from openai import OpenAI
from dotenv import load_dotenv
import os

load_dotenv()
client = OpenAI(api_key=os.getenv("API_KEY"), base_url=os.getenv("BASE_URL"))

print("=" * 50)
print("Welcome to the AI Assistant!")
print("=" * 50)

msg = [
    {
        "role": "system",
        # "content": "You are a friendly AI teacher. Explain every concept in simple language with real-life examples. Provide step-by-step explanations and encourage the user to ask questions if they need further clarification.",
        # "content": "You are a travel assistant. Help users plan their trips, find information about destinations, and provide recommendations.",
        "content": "You are a motivational coach. Inspire and guide users to achieve their goals, overcome challenges, and maintain a positive mindset.",
    }
]
while True:
    user_input = input("\nYou: ")
    if user_input.lower() in ["exit", "quit"]:
        print("Exiting the AI Assistant. Goodbye!")
        break

    msg.append({"role": "user", "content": user_input})
    response = client.chat.completions.create(
        model=os.getenv("MODEL"),
        messages=msg
    )


    msg.append({"role": "assistant", "content": response.choices[0].message.content})
    print("AI Assistant:", response.choices[0].message.content)