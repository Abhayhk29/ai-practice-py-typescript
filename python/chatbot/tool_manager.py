from tools import (roll_dice, get_current_time, generate_random_password)


def execute_tool(user_input: str, *args, **kwargs):
    """Execute a tool based on its name."""
    if 'roll' in user_input or 'dice' in user_input:
        return roll_dice(*args, **kwargs)
    elif 'time' in user_input or 'current time' in user_input:
        return get_current_time(*args, **kwargs)
    elif 'password' in user_input:
        return generate_random_password(*args, **kwargs)
    else:
        return None