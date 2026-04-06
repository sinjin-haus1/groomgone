# GroomGone 🐕

> Faceless AI video generator for dog groomers — before/after grooming transformation videos for TikTok, Instagram Reels, and YouTube Shorts.

## What is this?

GroomGone lets dog groomers upload before/after photos of dogs they've groomed and instantly generate viral TikTok/Reels/Shorts transformation videos. No face required. The dog is the star.

**The hook:** TikTok's #doggrooming has 20B+ views. Before/after grooming transformations are consistently viral. Groomers need a tool to create these at scale without video editing skills.

## The Problem

Dog groomers have:
- Great transformation results (dramatic before/after grooming makeovers)
- Zero video editing skills
- No budget for video teams
- TikTok algorithm rewards consistent grooming transformation content

## The Solution

GroomGone: Upload before/after photos → get a viral faceless TikTok video.

### Features
- **Before/after photo upload** (dog is the star, groomer's face never appears)
- **AI-generated viral hook text** (GPT-4o-mini — POV hooks, relatable captions)
- **Ken Burns pan/zoom effects** via FFmpeg
- **Text-to-speech voiceover** in warm, friendly voice (OpenAI TTS-1)
- **5 grooming-specific style presets:**
  - 🛁 **Dramatic Reveal** — slow zoom, suspenseful music, big transformation energy
  - ✂️ **Fresh & Clean** — bright, airy, pop music, "new dog energy"
  - 🧸 **Fluff to Puff** — zoom on the fluff, playful music, before looks like a mop
  - 🌟 **Show Stopper** — cinematic, dramatic lighting, powerful music
  - 😍 **Pawdorable** — cute pet music, hearts/flourishes, puppy energy
- **Auto-generated hashtags** based on dog breed and grooming style
- **One-click posting** to TikTok, Instagram Reels, YouTube Shorts
- **Groomer dashboard** with transformation history and video stats

## Tech Stack

- **Backend:** NestJS + MongoDB + GraphQL
- **Frontend:** Next.js 14 + Material UI (dark theme)
- **Video rendering:** FFmpeg
- **AI:** OpenAI GPT-4o-mini (hooks) + TTS-1 (voiceover)
- **Storage:** Cloudinary (images + rendered videos)
- **Social posting:** TikTok Creator API, Instagram Graph API, YouTube Data API

## Revenue Model

- SaaS subscription: **$29–$99/month per groomer**
- **Tier 1 ($29/mo):** 1 groomer, 10 videos/month, TikTok only
- **Tier 2 ($59/mo):** 1 groomer, unlimited videos, all platforms
- **Tier 3 ($99/mo):** Unlimited groomers, unlimited videos, priority rendering

## Trends Captured

- `#doggrooming` — 20B+ views on TikTok, consistently trending
- `#puppygrooming` — highly shareable pet content
- `#dogtok` — dog TikTok ecosystem
- Faceless video format — dog-centric, no groomer face required
- POV hooks — "POV: You dropped your dog off for grooming and got a new dog back"

## Getting Started

```bash
# Install dependencies
npm install

# Copy and fill in environment variables
cp .env.example .env

# Start MongoDB (Docker recommended)
docker run -d -p 27017:27017 --name groomgone-mongo mongo:latest

# Start the dev server
npm run start:dev
```

GraphQL playground available at: http://localhost:4000/graphql

## Status

- **Scaffold:** ✅ NestJS backend started
- **Repo:** https://github.com/sinjin-haus1/groomgone
- **Trello:** https://trello.com/b/69aa1c4df9b150d87b4f6982/autowork

---

_Built with 🐾 by sinjin.haus_
