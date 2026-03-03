import { eq, and, sql } from "drizzle-orm";

import { db } from "../index.js"
import { feeds, FeedFollows, feedFollows, User, Feed, users } from "../schema.js";

export async function createFeed(name: string, url: string, userId: string) {
    const [result] = await db.insert(feeds)
                            .values({
                                name: name,
                                url: url,
                                userId: userId
                            })
                            .returning();
    return result;
}

export async function getAllFeeds() {
    const result = await db.select().from(feeds);
    return result;
}

export async function getFeedByUrl(url: string) {
    const [result] = await db.select().from(feeds).where(eq(feeds.url, url));
    return result;
}

export async function createFeedFollow(user: User, feed: Feed) {
    const [newFeedFollow] = await db.insert(feedFollows)
                                    .values({ 
                                        feedId: feed.id,
                                        userId: user.id
                                    })
                                    .returning();
    
    const createdFeed = await db.select().from(feedFollows)
                                .innerJoin(feeds, eq(feedFollows.feedId, feeds.id))
                                .innerJoin(users, eq(feedFollows.userId, users.id))
                                .where(eq(feedFollows.id, newFeedFollow.id));

    return createdFeed[0];
}

export async function deleteFeedFollow(user:User, feed: Feed) {
    const deletedFeed = await db.delete(feedFollows)
                                .where(and(
                                    eq(feedFollows.userId, user.id),
                                    eq(feedFollows.feedId, feed.id)
                                ))
                                .returning();
    return deletedFeed;    
}

export async function markFeedFetched(feedId: string) {
    const updatedFeed: Feed[] = await db.update(feeds)
                                .set({
                                    lastFetchedAt: new Date()
                                })
                                .where(eq(feeds.id, feedId))
                                .returning();
    return updatedFeed[0];
}

export async function getNextFeedToFetch() {
    const nextFeed: Feed[] = await db.select()
                                     .from(feeds)
                                     .orderBy(sql`${feeds.lastFetchedAt} asc nulls first`)
                                     .limit(1);
    return nextFeed[0];
}

export async function getFeedFollowsForUser(user: User) {
    const followedFeeds = await db.select().from(feedFollows)
                                .innerJoin(feeds, eq(feedFollows.feedId, feeds.id))
                                .innerJoin(users, eq(feedFollows.userId, users.id))
                                .where(eq(feedFollows.userId, user.id));
    return followedFeeds;
}