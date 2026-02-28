import { setUser } from "src/config.js";
import { getUserByName } from "src/lib/db/queries/users.js";

export async function handlerLogin(cmdName: string, ...args: string[]) {
    if (args.length === 0) {
        throw new Error("username should be provided to login");
    }
    const user = await getUserByName(args[0]);

    if (!user) {
        throw new Error(`user '${args[0]}' does not exist`);
    }

    setUser(user.name);
    console.log(`User set to ${user.name}`);
}