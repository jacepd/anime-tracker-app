# 🎌 AniTrack

A full-featured mobile app for tracking anime, sharing with friends, and discovering what to watch next.

Built with **React Native (Expo)**, **Supabase**, and the **Jikan API** (MyAnimeList).

---

## ✨ Features

- 📋 **Track anime** — Watching, Completed, Plan to Watch, On Hold, Dropped
- 🔍 **Search 20,000+ anime** — Powered by Jikan/MyAnimeList API (no key needed)
- ⭐ **Rate & review** — Score anime 1-10, write reviews
- 👥 **Social feed** — See what friends are watching in real-time
- 📝 **Shared watchlists** — Collaborate on lists with friends
- 💬 **Direct messaging** — Chat with other users
- 📱 **iOS + Android** — One codebase via Expo

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Mobile | React Native + Expo (SDK 51) |
| Routing | Expo Router v3 (file-based) |
| Backend | Supabase (auth, DB, realtime) |
| Anime Data | Jikan API v4 (MyAnimeList) |
| State | Zustand |
| Styling | NativeWind (Tailwind for RN) |
| CI/CD | GitHub Actions + EAS Build |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo Go app on your phone (for quick testing)
- A free [Supabase](https://supabase.com) account

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/anime-tracker-app.git
cd anime-tracker-app
npm install
```

### 2. Set up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run `supabase/migrations/001_initial_schema.sql`
3. Copy your project URL and anon key from **Settings → API**

### 3. Configure environment

```bash
cp .env.example .env
# Edit .env and add your Supabase URL and anon key
```

### 4. Run the app

```bash
npm start
# Scan QR code with Expo Go on your phone
# Or press 'i' for iOS simulator / 'a' for Android emulator
```

---

## 📁 Project Structure

```
anime-tracker-app/
├── app/                    # Expo Router screens (file-based)
│   ├── _layout.tsx         # Root layout + auth listener
│   ├── tabs/               # Main tab screens
│   │   ├── index.tsx       # Home (trending, seasonal)
│   │   ├── search.tsx      # Search + genre browse
│   │   ├── mylist.tsx      # Personal anime list
│   │   ├── social.tsx      # Friend activity feed
│   │   └── profile.tsx     # User profile
│   ├── auth/               # Login & signup screens
│   └── anime/[id].tsx      # Anime detail (modal)
├── components/
│   ├── anime/              # AnimeCard, AnimeListCard
│   └── social/             # ActivityItem, etc.
├── stores/                 # Zustand state stores
│   ├── authStore.ts
│   └── animeListStore.ts
├── lib/
│   ├── supabase.ts         # Supabase client
│   └── jikan.ts            # Jikan API client
├── supabase/migrations/    # Database schema SQL
└── .github/workflows/      # GitHub Actions CI
```

---

## 🌐 Jikan API

This app uses the [Jikan API v4](https://jikan.moe/) — a free, unofficial MyAnimeList API with:

- 20,000+ anime titles
- Search, genres, seasonal data
- Scores, ratings, episode counts
- Cover art, trailers, synopses
- **No API key required**
- Rate limit: 3 requests/sec (handled automatically)

---

## 🗃️ Database Schema

Key tables in Supabase:

| Table | Purpose |
|---|---|
| `profiles` | User profiles |
| `anime_list` | Per-user anime tracking entries |
| `follows` | Social graph (who follows who) |
| `activity_feed` | Friend activity events |
| `watchlists` | Shared/public watchlists |
| `messages` | Direct messages |

All tables have Row Level Security (RLS) enabled.

---

## 📦 Deploying to App Stores

This project uses [EAS Build](https://docs.expo.dev/build/introduction/):

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build --platform ios    # App Store
eas build --platform android # Google Play
```

---

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.
