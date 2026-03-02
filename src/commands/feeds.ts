import { readConfig } from "src/config.js";
import { createFeed, createFeedFollow, getAllFeeds, getFeedByUrl, getFeedFollowsForUser } from "src/lib/db/queries/feeds.js";
import { getUserById, getUserByName } from "src/lib/db/queries/users.js";
import { Feed, User } from "src/lib/db/schema.js";

export async function handlerAddFeed(cmdName: string, ...args: string[]) {
    if (args.length < 2) {
        throw new Error(`Command Usage: ${cmdName} <title> <url>`);
    }

    const currentUser = readConfig().currentUserName;
    const user = await getUserByName(currentUser);

    if (!user) {
        throw new Error(`User ${currentUser} is not found`);
    }

    const title = args[0];
    const url = args[1];

    const result = await createFeed(title, url, user.id);

    if (!result) {
        throw new Error("Failed to create feed");
    }

    await createFeedFollow(user, result);

    console.log(`Feed ${result.name} added to ${user.name}`);
    printFeed(result, user);
}

export async function handlerFeeds(cmdName: string, ...args: string[]) {
    const feeds = await getAllFeeds();

    if (feeds.length === 0) {
        throw new Error("No feeds found");
    }

    for (let feed of feeds) {
        const user = await getUserById(feed.userId);
        console.log(`* ${feed.name} - ${feed.url} - ${user.name}`)
    }
}

export async function handlerFollow(cmdName: string, ...args: string[]) {
    if (args.length !== 1) {
        throw new Error(`Command Usage: ${cmdName} <url>`)
    }

    const url = args[0];
    const feed = await getFeedByUrl(url);

    if (!feed) {
        throw new Error(`Feed with url '${url}' not found`)
    }
    
    const currentUser = readConfig().currentUserName;
    const user = await getUserByName(currentUser);

    if (!user) {
        throw new Error(`User ${currentUser} is not found`);
    }

    const followedFeed = await createFeedFollow(user, feed);

    console.log(`Feed '${followedFeed.feeds.name}' followed by '${followedFeed.users.name}`)
}

export async function handlerFollowing(cmdName: string, ...args: string[]) {
    if (args.length !== 0) {
        throw new Error(`Command Usage: ${cmdName}`)
    }

    const currentUser = readConfig().currentUserName;
    const user = await getUserByName(currentUser);

    if (!user) {
        throw new Error(`User ${currentUser} is not found`);
    }

    const followedFeeds = await getFeedFollowsForUser(user);

    if (followedFeeds.length === 0) {
        console.log(`${user.name} is not following any feeds`);
        return;
    }

    console.log(`${user.name} is following:`)
    for (let feed of followedFeeds) {
        console.log(`  * ${feed.feeds.name}`);
    };

}

function printFeed(feed: Feed, user: User) {
  console.log(`* ID:       ${feed.id}`);
  console.log(`* Created:  ${feed.createdAt}`);
  console.log(`* Updated:  ${feed.updatedAt}`);
  console.log(`* name:     ${feed.name}`);
  console.log(`* URL:      ${feed.url}`);
  console.log(`* User:     ${user.name}`);
}