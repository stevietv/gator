import { fetchFeed } from "src/lib/rss/rssFeed.js";

export async function handlerAgg(cmdName: string, ...args: string[]) {
    const feedUrl = 'https://www.wagslane.dev/index.xml';
    const rssFeed = await fetchFeed(feedUrl);
    console.log(JSON.stringify(rssFeed, null, 2));
}