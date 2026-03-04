# Gator - RSS Feed Aggregator

A command-line RSS feed aggregator built with TypeScript, Node.js, and PostgreSQL.

## Requirements

- **PostgreSQL** - A PostgreSQL database is required to run Gator. Make sure PostgreSQL is installed and running on your system.
- **Node.js** - Version 18 or higher

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

## Configuration

Gator uses a configuration file located at `~/.gatorconfig.json` to store the database URL and the currently logged-in user.

### Setting Up the Config File

The config file must contain the following fields:

```json
{
  "db_url": "postgres://user:password@localhost:5432/gator_db",
}
```

Replace:
- `user` and `password` with your PostgreSQL credentials
- `localhost` and `5432` with your PostgreSQL host and port (if different)
- `gator_db` with your database name

### Initial Setup

Before running commands, run the database migrations:

```bash
npm run migrate
```

This will set up the required database schema.

## Running the CLI

The CLI is run using:

```bash
npm start <command> [arguments]
```

## Commands

### User Management

#### `register <username>`
Register a new user and set it as the current user.

```bash
npm start register alice
```

#### `login <username>`
Log in as an existing user. Updates the config file with the new current user.

```bash
npm start login alice
```

#### `users`
List all registered users. The current user is marked with `(current)`.

```bash
npm start users
```

### Feed Management

#### `addfeed <title> <url>`
Add a new RSS feed. Requires being logged in.

```bash
npm start addfeed "Tech News" https://example.com/feed.xml
```

#### `feeds`
List all available feeds with their URLs and the user who created them.

```bash
npm start feeds
```

#### `follow <url>`
Follow a feed by its URL. Requires being logged in.

```bash
npm start follow https://example.com/feed.xml
```

#### `unfollow <url>`
Unfollow a feed by its URL. Requires being logged in.

```bash
npm start unfollow https://example.com/feed.xml
```

#### `following`
List all feeds the current user is following. Requires being logged in.

```bash
npm start following
```

### Feed Aggregation

#### `agg <time_between_reqs>`
Run the feed aggregator to fetch new posts at regular intervals. The aggregator will continuously fetch feeds based on the specified time interval.

Time intervals can be specified in:
- `ms` - milliseconds
- `s` - seconds
- `m` - minutes
- `h` - hours

```bash
npm start agg 10m
```

This will fetch feeds every 10 minutes.

### Browsing Posts

#### `browse [optional_number_of_posts]`
Browse the most recent posts from all feeds you're following. Optionally specify the number of posts to display (default: 2). Requires being logged in.

```bash
npm start browse
npm start browse 5
```

## Example Workflow

```bash
# Register a new user
npm start register alice

# Add a feed
npm start addfeed "Hacker News" https://news.ycombinator.com/rss

# List all feeds
npm start feeds

# Follow the feed
npm start follow https://news.ycombinator.com/rss

# Start the aggregator to fetch posts periodically
npm start agg 30m

# In another terminal, browse posts
npm start browse 10
```

## Development Scripts

- `npm run start` - Run the CLI
- `npm run generate` - Generate database migrations with Drizzle Kit
- `npm run migrate` - Run database migrations
