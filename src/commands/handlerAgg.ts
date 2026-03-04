import { scrapeFeeds } from "src/lib/rss/rssFeed.js";

export async function handlerAgg(cmdName: string, ...args: string[]) {
    if (args.length !== 1) {
        throw new Error(`Command Usage: ${cmdName} <time_between_reqs>`)
    }

    const durationStr = args[0];
    const timeBetweenRequests = parseDuration(durationStr);

    console.log(`Collecting feeds every ${durationStr}`);

    scrapeFeeds().catch(handleError);
   
    const interval = setInterval(() => {
        scrapeFeeds().catch((error) => {
            handleError(error)
    });
    }, timeBetweenRequests);

    await new Promise<void>((resolve) => {
        process.on("SIGINT", () => {
        console.log("Shutting down feed aggregator...");
        clearInterval(interval);
        resolve();
  });
});
}

function handleError(error: any) {
    if (error instanceof Error) {
        console.log(`Error Encountered in aggregator cycles: ${error.stack}`)
    }
}

function parseDuration(durationStr: string) {
    const regex = /^(\d+)(ms|s|m|h)$/;
    const match = durationStr.match(regex);

    if (!match) {
        throw new Error("invalid duration provided to aggregator");
    }

    const duration = Number(match[1]);
    const unit = match[2];

    switch (unit) {
        case "ms":
            return duration;
        case "s":
            return duration * 1000;
        case "m":
            return duration * 1000 * 60;
        case "h":
            return duration * 1000 * 60 * 60;
        default:
            throw new Error(`invalid time unit '${unit}`);
    }
}