# NightHack - Hackathon Registration Portal

A SvelteKit-based hackathon registration portal with Firebase/Firestore backend.

## Quick Start

```bash
# Install dependencies
bun install

# Set up environment variables
cp .env.example .env
# Edit .env with your Firebase credentials and admin token

# Run development server
bun run dev
```

## Environment Variables

Create a `.env` file with the following variables:

| Variable                | Description                              | Required |
| ----------------------- | ---------------------------------------- | -------- |
| `PUBLIC_HACKATHON_NAME` | Public name of the hackathon             | Yes      |
| `FIREBASE_PROJECT_ID`   | Firebase project ID                      | Yes      |
| `FIREBASE_CLIENT_EMAIL` | Firebase service account email           | Yes      |
| `FIREBASE_PRIVATE_KEY`  | Firebase private key (with `\n` escaped) | Yes      |
| `ADMIN_SECRET_TOKEN`    | Token for admin authentication           | Yes      |

### Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project (or use existing)
3. Enable Firestore Database
4. Go to Project Settings > Service Accounts
5. Generate a new private key
6. Copy the credentials to your `.env` file

### Firestore Schema

The app automatically creates the following collections:

- `registrations` - Team registrations
- `settings` - Hackathon settings (document ID: `hackathon`)

## Admin Access

### Seeding an Admin Account

The admin panel uses token-based authentication. Set the `ADMIN_SECRET_TOKEN` environment variable to a secure value:

```env
ADMIN_SECRET_TOKEN=your-secure-random-token
```

To access the admin panel:

1. Go to `/admin/login`
2. Enter the admin token
3. You'll be redirected to the dashboard

## Features

### Public Registration (`/`)

- Team name and project idea collection
- Multiple team members with roles/skills
- Dietary restrictions and GitHub handles
- Duplicate registration prevention
- Reference ID generation

### Admin Dashboard (`/admin`)

- Paginated registrations table
- Search by team name or email
- Filter by status (pending/approved/rejected/waitlisted)
- Quick status actions
- Registration statistics
- Daily registration counts
- CSV export

### Settings (`/admin/settings`)

- Event dates (start/end)
- Theme
- Max team size
- Prize descriptions

## Project Structure

```
src/
├── lib/
│   ├── types.ts           # TypeScript types
│   └── server/
│       └── firebase.ts   # Firebase admin SDK
├── routes/
│   ├── +page.svelte     # Public registration form
│   ├── +page.server.ts  # Registration form action
│   ├── admin/
│   │   ├── login/      # Admin login
│   │   ├── settings/  # Settings page
│   │   └── +page.svelte   # Admin dashboard
│   ├── api/
│   │   └── export/    # CSV export endpoint
│   └── hooks.server.ts  # Auth middleware
├── .env                # Environment variables
└── .env.example        # Example env vars
```

## Running Locally

```bash
bun run dev
```

Visit http://localhost:5173 to see the registration form.

## Building for Production

```bash
bun run build
```

## Tech Stack

- SvelteKit 2
- Svelte 5
- TypeScript
- Firebase Admin SDK
- Tailwind CSS v4
