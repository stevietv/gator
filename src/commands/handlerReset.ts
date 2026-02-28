import { deleteAllUsers } from "src/lib/db/queries/users.js";

export async function handlerReset(cmdName: string, ...args: string[]) {
    try {
        await deleteAllUsers();
        console.log("All users deleted")
    } catch (error) {
        throw new Error ("Unable to delete all users")
    }
}