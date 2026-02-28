import { readConfig, setUser } from "src/config.js";
import { createUser, getUserByName, getUsers } from "src/lib/db/queries/users.js";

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

export async function handlerUsers(cmdName: string, ...args: string[]) {
    const currentUser = readConfig().currentUserName;
    const users = await getUsers();
    for (const user of users) {
        if (user.name === currentUser) {
            console.log(`${user.name} (current)`)
        }
        else {
            console.log(user.name)
        }
    }
}

