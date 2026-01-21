# Flatmate Goals Board

A collaborative sticky notes board where you and your flatmates can track weekly goals with colorful checklists!

## Features

- **Sticky Notes Board** - Each flatmate gets their own colorful sticky note
- **Weekly Checklists** - Add, check off, edit, and delete tasks
- **Progress Tracking** - See completion status at a glance
- **Automatic Weekly Reset** - Fresh start every week
- **Progressive Web App (PWA)** - Install on any device and use offline
- **Real-time Sync** - See updates instantly across all devices
- **Simple username login** - No passwords needed
- **Weekly reminder notifications** - Sunday evening check-ins
- **Colorful & Fun** - 6 different note colors with rotation effects
- **Responsive design** - Works on desktop, tablet, and mobile

## Quick Start

1. Install dependencies:
```bash
npm install --legacy-peer-deps
```

2. Set up Firebase (see [SETUP.md](./SETUP.md) for detailed instructions):
   - Create a Firebase project
   - Enable Firestore Database
   - Copy your Firebase config to `src/firebase.js`

3. Create PWA icons (see [ICON_INSTRUCTIONS.md](./ICON_INSTRUCTIONS.md)):
   - Open `generate-icons.html` in a browser
   - Save the generated icons to the `public` folder
   - Or create your own custom icons

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:5173](http://localhost:5173) in your browser

## Installing as a PWA

Once deployed, users can install the app on their devices:

**On Desktop (Chrome, Edge):**
1. Click the install icon in the address bar
2. Or use the install prompt that appears after a few seconds

**On Mobile (iOS Safari):**
1. Tap the Share button
2. Select "Add to Home Screen"

**On Mobile (Android Chrome):**
1. Tap the three dots menu
2. Select "Install app" or "Add to Home Screen"

The app will work offline and sync when back online!

## Full Setup Guide

See [SETUP.md](./SETUP.md) for complete setup instructions, Firebase configuration, deployment options, and more.

## Troubleshooting

Having issues? Check [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) for solutions to common problems:
- **"Missing or insufficient permissions"** error → Fix Firestore rules
- Firebase configuration issues
- PWA installation problems
- Dependencies and build errors

## Tech Stack

- React 19
- Vite
- Vite PWA Plugin (Progressive Web App support)
- Firebase (Firestore for real-time database)
- React Quill (rich text editor)
- date-fns (date formatting)
- Workbox (service worker & offline caching)

## License

MIT
