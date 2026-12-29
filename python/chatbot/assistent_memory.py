from openai import OpenAI
from dotenv import load_dotenv
import os

load_dotenv()
client = OpenAI(api_key=os.getenv("API_KEY"), base_url=os.getenv("BASE_URL"))

print("=" * 50)
print("Welcome to the AI Assistant!")
print("=" * 50)

msg = []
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