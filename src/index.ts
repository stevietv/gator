import { CommandsRegistry, registerCommand, runCommand } from "./commands/commands.js";
import { handlerLogin, handlerRegister, handlerUsers } from "./commands/users.js";
import { handlerReset } from "./commands/handlerReset.js";
import { handlerAgg } from "./commands/handlerAgg.js";
import { handlerAddFeed, handlerFeeds, handlerFollow, handlerFollowing, handlerUnfollow } from "./commands/feeds.js";
import { middlewareLoggedIn } from "./lib/middlewares.js";
import { handlerBrowse } from "./commands/posts.js";

async function main() {
    const commandsRegistry: CommandsRegistry = {};
    registerCommand(commandsRegistry, 'login', handlerLogin);
    registerCommand(commandsRegistry, 'register', handlerRegister);
    registerCommand(commandsRegistry, 'reset', handlerReset);
    registerCommand(commandsRegistry, 'users', handlerUsers);
    registerCommand(commandsRegistry, 'agg', handlerAgg);
    registerCommand(commandsRegistry, 'addfeed', middlewareLoggedIn(handlerAddFeed));
    registerCommand(commandsRegistry, 'feeds', handlerFeeds);
    registerCommand(commandsRegistry, 'follow', middlewareLoggedIn(handlerFollow));
    registerCommand(commandsRegistry, 'unfollow', middlewareLoggedIn(handlerUnfollow));
    registerCommand(commandsRegistry, 'following', middlewareLoggedIn(handlerFollowing));
    registerCommand(commandsRegistry, 'browse', middlewareLoggedIn(handlerBrowse));

    const input = process.argv;

    if (input.length === 2) {
        console.log("No command provided");
        process.exit(1);
    }

    const command = input[2];
    const args: string[] = input.slice(3);

    try {
        await runCommand(commandsRegistry, command, ...args);
    }
    catch (error) {
        if (error instanceof Error) {
            console.error(error.message)
            process.exit(1);
        }
    }

    process.exit(0);
}

main();