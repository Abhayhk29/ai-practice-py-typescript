
from planner import choose_tool

print("Welcome to the AI Planner!")
print("=" * 50)

print(
    choose_tool(
        "I want to know the current time and also roll a dice. Can you help me with that?")
)
print(
    choose_tool(
        "Please generate a secure password for my new account."
    )   
)

print(
    choose_tool(
        "I just want to chat and have a conversation with you."
    )   
)

print(
    choose_tool(
        "Can you tell me the current time and also roll a dice for me?"
    )   
)