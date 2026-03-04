import { getPostsForUser } from "src/lib/db/queries/posts.js";
import { Posts, User } from "src/lib/db/schema.js";

export async function handlerBrowse(cmdName: string, user: User, ...args: string[]) {
    if (args.length > 1) {
        throw new Error(`Command Usage: ${cmdName} <optional_number_of_posts>`)
    }
    let limit = args.length === 1 ? Number(args[0]) : 2;
    
    const posts: Posts[] = await getPostsForUser(user, limit);

    if (posts.length === 0) {
        console.log(`${user.name} is not following any feeds with any posts`);
        return;
    }

    console.log(`${user.name} newest followed posts:`);
    for (let post of posts) {
        console.log(` * ${post.title} at ${post.publishedAt}`);
        console.log(`   [${post.url}]`);
        if (post.description !== '') {
            console.log(`   - ${post.description}`);
        }
    };
}