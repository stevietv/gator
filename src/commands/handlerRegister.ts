import { setUser } from "src/config.js";
import { createUser, getUserByName } from "src/lib/db/queries/users.js";

export async function handlerRegister(cmdName: string, ...args: string[]) {
    if (args.length === 0) {
        throw new Error("username should be provided to register");
    }
    const user = args[0];

    const existingUser = await getUserByName(user);

    if (existingUser) {
        throw new Error(`User '${user}' already exists`);
    }

    const result = await createUser(user);
    setUser(result.name);

    console.log(`User '${user}' was created`);
    console.log(result);
}
