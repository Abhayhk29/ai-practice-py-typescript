from tools import (roll_dice, get_current_time, generate_random_password)


print("Test tools loaded successfully.")
roll = roll_dice()
print(f"Rolled a dice: {roll}")
time = get_current_time()
print(f"Current time: {time}")
password = generate_random_password()
print(f"Generated password: {password}")
