import fs from 'fs';

function getCurrentTime(): string {
    const now = new Date();
    return now.toLocaleTimeString();
}


function rollDice(sides: number = 6): number {
    return Math.floor(Math.random() * sides) + 1;
}


function generateRandomPassword(length: number = 9): string {
    const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
    let password = "";
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * charset.length);
        password += charset[randomIndex];
    }
    return password;
}

function readFileContent(filePath: string): string | null {
    try {
        const content = fs.readFileSync("chatbot/data/" + filePath, 'utf-8');
        return content;
    } catch (error) {
        console.error(`Error reading file at ${filePath}:`, error);
        return null;
    }
}

export { getCurrentTime, rollDice, generateRandomPassword, readFileContent };