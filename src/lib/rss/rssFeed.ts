import { XMLParser } from "fast-xml-parser";

export type RSSFeed = {
    channel: {
        title: string;
        link: string;
        description: string;
        item: RSSItem[];
    };
};

export type RSSItem = {
    title: string;
    link: string;
    description: string;
    pubDate: string;
}

export async function fetchFeed(feedURL: string) {
    try {
        const response = await fetch(feedURL, {
            headers: {
                'User-Agent': 'gator/1.0',
                accept: "application/rss+xml"
            }
        });

        if (!response.ok) {
            throw new Error(`Feed Failed: ${response.status} ${response.statusText}`)
        }

        const responseText = await response.text();
        const parser = new XMLParser();
        const jObj = parser.parse(responseText);
        
        const rssFeed = generateRSSFeed(jObj);
        return rssFeed;

    } catch (error) {
        if (error instanceof Error) {
            console.error('Unable to fetch RSS feed: ', error.message);
        }
    }
}

function generateRSSFeed(data: any): RSSFeed {
    const rawFeed = data.rss?.channel;
    if (!rawFeed) {
        throw new Error('Feed is missing channel')
    }

    if (!rawFeed.title || !rawFeed.link || !rawFeed.description) {
        throw new Error('Feed does not contain title, link or description');
    }

    const rssFeed: RSSFeed = {
        channel: {
            title: rawFeed.title,
            link: rawFeed.link,
            description: rawFeed.description,
            item: []
        },
    };

    const items: RSSItem[] = [];

    if(rawFeed.item) {
        if (Array.isArray(rawFeed.item)) {
            for (const item of rawFeed.item) {
                const rssItem = generateRSSItem(item);
                if (rssItem) {
                    items.push(rssItem)
                }
            }
        }
        else {
            const rssItem = generateRSSItem(rawFeed.item);
            if (rssItem) {
                items.push(rssItem)
            }
       }
    }   

    rssFeed.channel.item = items;

    return rssFeed;
}

function generateRSSItem(item: any): RSSItem | undefined {
    if (item.title && item.link && item.description && item.pubDate) {
        const rssItem: RSSItem = {
            title: item.title,
            link: item.link,
            description: item.description,
            pubDate: item.pubDate
        }
        return rssItem;

    }

    return undefined;
}

