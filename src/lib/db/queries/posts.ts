import { desc, eq, getTableColumns} from "drizzle-orm";
import { db} from "../index.js"
import { feedFollows, feeds, posts, Posts, User } from "../schema.js";

export async function createPost(
                        title: string,
                        url: string, 
                        description: string | null,
                        publishedAt: Date,
                        feedId: string
                    ) {
    const [result] = await db.insert(posts)
                             .values({
                                title,
                                url,
                                description,
                                publishedAt,
                                feedId
                            }).onConflictDoNothing()
                            .returning();
    
    return result;
}

export async function getPostsForUser(user: User, limit: number): Promise<Posts[]> {
    const result = await db.select({
                                ...getTableColumns(posts)
                            })
                            .from(posts)
                            .innerJoin(feedFollows, eq(posts.feedId, feedFollows.feedId))
                            .innerJoin(feeds, eq(posts.feedId, feeds.id))
                            .where(eq(feedFollows.userId, user.id))
                            .orderBy(desc(posts.publishedAt))
                            .limit(limit);
    return result;
}