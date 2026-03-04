import { desc, eq, getTableColumns} from "drizzle-orm";
import { db} from "../index.js"
import { feedFollows, feeds, NewPost, posts, Posts, User } from "../schema.js";

export async function createPost(post: NewPost
                    ) {
    const [result] = await db.insert(posts)
                             .values(post).onConflictDoNothing()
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