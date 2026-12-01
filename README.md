# Stillroom

A small photo collection app built with Next.js. Sign in with one of the demo accounts, browse the collection, and save photographs you like.

## Run it locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. The gallery uses a built-in set of sample photographs until an Unsplash access key is added to `.env.local` as `UNSPLASH_ACCESS_KEY`. The key stays on the server and is never sent to the browser.

Likes are stored locally with Level in `./data/likes` by default. Set `LEVEL_DB_PATH` to change the database location.

## Demo accounts

| Username | Password | Result |
| --- | --- | --- |
| `muser1` | `mpassword1` | Sign in |
| `muser2` | `mpassword2` | Sign in |
| `muser3` | `mpassword3` | Blocked account message |
| Anything else | Any password | Invalid credentials message |

The demo authentication is intentionally self-contained for the exercise. Replace it with a real identity provider and persistent user records before using this pattern in a public app.
