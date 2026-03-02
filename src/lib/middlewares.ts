import { CommandHandler, UserCommandHandler } from "src/commands/commands.js";
import { readConfig } from "src/config.js";
import { getUserByName } from "./db/queries/users.js";

type middlewareLoggedIn = (handler: UserCommandHandler) => CommandHandler;

export function middlewareLoggedIn(handler: UserCommandHandler): CommandHandler {
    return async(cmdName: string, ...args:string[]): Promise<void> => {
        const currentUser = readConfig().currentUserName;
        
        if (!currentUser) {
            throw new Error(`No user is logged in`);
        }

        const user = await getUserByName(currentUser);

        if (!user) {
            throw new Error(`User ${currentUser} is not found`);
        }
        await handler(cmdName, user, ...args);
    }
}   