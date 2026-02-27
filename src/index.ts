import { CommandsRegistry, handlerLogin, registerCommand, runCommand } from "./commands/commands.js";
import {readConfig, setUser } from "./config.js";

function main() {
    const commandsRegistry: CommandsRegistry = {};
    registerCommand(commandsRegistry, 'login', handlerLogin);
    const input = process.argv;

    if (input.length === 2) {
        console.log("No command provided");
        process.exit(1);
    }

    const command = input[2];
    const args: string[] = input.slice(3);

    try {
        runCommand(commandsRegistry, command, ...args);
    }
    catch (error) {
        if (error instanceof Error) {
            console.error(error.message)
            process.exit(1);
        }
    }

}

main();