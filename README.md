# Meditation Timer PWA

A simple, focused meditation timer built as a Progressive Web App for personal use on Pixel 8.

## Features

- ⏱️ Preset timers (5, 10, 15, 20, 30 minutes) + custom duration
- 🔔 Gong sound at start and end with volume control
- ⏳ Configurable lead-in countdown (3s, 5s, 10s)
- 📊 Session history and statistics
- 📱 Works offline after first load
- 🔒 Screen stays on during meditation
- 🔔 Notifications when timer completes (even when phone locked)
- 💾 All data stored locally in browser

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- next-pwa for PWA functionality
- Web APIs: Wake Lock, Notifications, Page Visibility, Web Audio

## Setup

1. Clone and install dependencies:
   ```bash
   npm install
   ```

2. Download a gong sound from [freesound.org](https://freesound.org):
   - Search for "meditation gong" or "bell"
   - Download MP3 file
   - Save as `public/gong.mp3`
   - Add attribution to this README

3. Run development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   npm run start
   ```

## PWA Installation

For testing on Pixel 8:

1. Build and run production server
2. Expose via HTTPS (use ngrok or similar)
3. Open in Chrome on Pixel 8
4. Tap "Add to Home Screen" or install prompt
5. Open from home screen to use as PWA

## Project Structure

```
/app
  /page.tsx          # Main timer UI
  /history/page.tsx  # History view
  /settings/page.tsx # Settings view
  /layout.tsx        # Root layout with bottom nav
/components
  /Timer.tsx         # Timer logic and UI
  /SessionList.tsx   # Session history list
  /BottomNav.tsx     # Bottom navigation
/lib
  /storage.ts        # LocalStorage helpers
  /audio.ts          # Gong playback + volume
  /types.ts          # TypeScript interfaces
/public
  /manifest.json     # PWA manifest
  /icon-192.png      # PWA icon (192x192)
  /icon-512.png      # PWA icon (512x512)
  /gong.mp3          # Gong sound file
```

## Audio Attribution

**TODO:** Add your gong sound attribution here after downloading from freesound.org

Example:
```
Gong sound: "Meditation Bell" by [Author Name]
License: Creative Commons Attribution 3.0
Source: https://freesound.org/people/[author]/sounds/[id]/
```

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Deploy automatically

### Other Platforms

- Netlify: Works with Next.js
- Railway: Supports Next.js deployments
- Self-hosted: Use `npm run start` with PM2 or similar

## HTTPS Requirement

PWA features (wake lock, notifications, service workers) require HTTPS in production.
All recommended hosting platforms provide HTTPS automatically.

## Testing Checklist

- [ ] Install prompt appears
- [ ] Offline mode works
- [ ] Wake lock keeps screen on during meditation
- [ ] Notifications appear when phone locked
- [ ] Timer continues when app backgrounded
- [ ] Lead-in countdown works correctly
- [ ] Gong plays at start and end
- [ ] Volume control works
- [ ] Settings persist across sessions
- [ ] History tracks all sessions
- [ ] Pause/resume works correctly
- [ ] Stop button saves partial sessions

## License

Personal use project
