from datetime import datetime
import random
import string
import secrets


def roll_dice(sides: int = 6) -> int:
    """Roll a dice with the given number of sides."""
    return random.randint(1, sides)

def get_current_time() -> str:
    """Get the current time as a string."""
    return datetime.now().strftime("%Y-%m-%d %H:%M:%S")


def generate_random_password(length: int = 12) -> str:
    """Generate a random password of the given length."""
    characters = string.ascii_letters + string.digits + string.punctuation
    return ''.join(secrets.choice(characters) for _ in range(length))

def read_txt_file(file_path: str) -> str:
    """Read the content of a text file."""
    try:
        # Using 'with' statement to ensure the file is properly closed after reading
        # Using 'r' mode to read the file
        with open(file_path, 'r') as file:
            return file.read()
    except FileNotFoundError:
        return f"File not found: {file_path}"
    except Exception as e:
        return f"An error occurred while reading the file: {str(e)}"


# print("Test tools loaded successfully.")
# roll = roll_dice()
# print(f"Rolled a dice: {roll}")
# time = get_current_time()
# print(f"Current time: {time}")
# password = generate_random_password()
# print(f"Generated password: {password}")