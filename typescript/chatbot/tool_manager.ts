import {rollDice, getCurrentTime, generateRandomPassword, readFileContent } from './tools.ts';

export function executeTool(userInput: string, ...args: any[]): any {
    if (userInput.includes('roll') || userInput.includes('dice')) {
        return rollDice(...args);
    } else if (userInput.includes('time') || userInput.includes('current time')) {
        return getCurrentTime();
    } else if (userInput.includes('password')) {
        return generateRandomPassword(...args);
    } else if (userInput.includes('summarize') || userInput.includes('summary')) {
        const filePath = userInput.split(' ').pop(); // Assuming the file path is the last word in the input
        if (filePath) {
            const content = readFileContent(filePath);
            if (content) {
                // Here you can implement your summarization logic or call an external API for summarization
                return `Summary of the file content: ${content}...`; // Example: returning the first 100 characters as a summary
            }
        }
        return null;
    }
    return null;
}