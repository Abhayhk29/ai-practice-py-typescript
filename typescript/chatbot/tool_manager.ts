import {rollDice, getCurrentTime, generateRandomPassword } from './tools.ts';

export function executeTool(userInput: string, ...args: any[]): any {
    if (userInput.includes('roll') || userInput.includes('dice')) {
        return rollDice(...args);
    } else if (userInput.includes('time') || userInput.includes('current time')) {
        return getCurrentTime();
    } else if (userInput.includes('password')) {
        return generateRandomPassword(...args);
    }
    return null;
}