# Progressive Web App (PWA) Guide

Your Flatmate Journal is now a full Progressive Web App! This means users can install it on their devices and use it like a native app.

## What is a PWA?

A Progressive Web App combines the best of web and mobile apps:

- **Installable**: Add to home screen on any device
- **Offline capable**: Works without internet connection
- **Fast**: Cached resources load instantly
- **Engaging**: Push notifications and full-screen experience
- **Always up-to-date**: Auto-updates when online

## PWA Features Included

### 1. Service Worker

The app automatically caches:
- HTML, CSS, and JavaScript files
- Images and fonts
- Firebase resources
- Google Fonts

**Benefits:**
- Instant loading after first visit
- Works offline (viewing cached entries)
- Reduced data usage

### 2. Web App Manifest

Configured in `vite.config.js`:
- App name: "Flatmate Journal"
- Theme color: #667eea (purple gradient)
- Display mode: Standalone (full-screen)
- App icons for all device sizes

### 3. Install Prompt

A custom install prompt appears:
- Shows 3 seconds after page load
- Only shows on supported browsers
- Can be dismissed (won't show again this session)
- Provides easy one-click installation

### 4. Auto-Updates

The service worker automatically:
- Checks for updates when online
- Prompts user to reload for new version
- Keeps app content fresh

## Setting Up PWA Icons

**Required before installation works:**

1. Open `generate-icons.html` in your browser
2. Right-click each icon and save to `public` folder:
   - `icon-192.png` (192x192)
   - `icon-512.png` (512x512)
   - `icon.png` (512x512)

See [ICON_INSTRUCTIONS.md](./ICON_INSTRUCTIONS.md) for detailed steps.

## Testing PWA Features

### Development Testing

The PWA works in development mode:
```bash
npm run dev
```

Open Chrome DevTools → Application tab:
- **Manifest**: Check app manifest configuration
- **Service Workers**: See registered service worker
- **Storage**: View cached resources

### Production Testing

For full PWA testing, build and preview:

```bash
npm run build
npm run preview
```

Then test installation:
1. Look for install icon in address bar
2. Wait for install prompt to appear
3. Try installing the app
4. Test offline by:
   - Going offline in DevTools
   - Or disconnecting internet
   - App should still load

## Installing the App

### Desktop (Chrome, Edge, Brave)

1. Visit the deployed app
2. Click the install icon (⊕) in address bar
3. Click "Install" in the popup
4. App opens in its own window

### Mobile (Android Chrome)

1. Visit the app in Chrome
2. Tap "Add to Home Screen" banner
3. Or tap ⋮ menu → "Install app"
4. App appears on home screen

### Mobile (iOS Safari)

1. Visit the app in Safari
2. Tap Share button (⬆)
3. Scroll down, tap "Add to Home Screen"
4. Tap "Add" to confirm
5. App appears on home screen

**Note:** iOS requires HTTPS for PWA installation (works on localhost for testing)

## Offline Capabilities

### What Works Offline:

- Viewing previously loaded entries
- Reading cached content
- Navigating between pages
- Viewing user interface

### What Requires Internet:

- Creating new entries
- Adding reactions and comments
- Seeing new entries from others
- Real-time updates
- Authentication (first login)

The app automatically syncs when connection is restored.

## Updating the App

### For Developers

After making changes:

1. The service worker detects updates automatically
2. Users see "New content available. Reload to update?"
3. Clicking "OK" loads the new version

To force an update during development:
- Chrome DevTools → Application → Service Workers
- Click "Update" or "Unregister"

### For Users

Updates happen automatically:
1. App checks for updates on load
2. Downloads new version in background
3. Prompts to reload for update
4. New version activates on reload

## Customizing PWA Settings

### Change App Name

Edit `vite.config.js`:
```javascript
manifest: {
  name: 'Your App Name',
  short_name: 'Short Name',
  // ...
}
```

### Change Theme Color

Edit `vite.config.js`:
```javascript
manifest: {
  theme_color: '#your-color',
  background_color: '#your-bg-color',
  // ...
}
```

### Modify Cache Strategy

Edit `vite.config.js` → `workbox` section:
- Add more URL patterns to cache
- Change cache expiration times
- Adjust cache strategies (CacheFirst, StaleWhileRevalidate, etc.)

### Disable Install Prompt

Remove `<InstallPrompt />` from `Dashboard.jsx`

## Deployment Considerations

### HTTPS Required

PWAs require HTTPS in production. These platforms provide free SSL:
- Firebase Hosting (automatic)
- Netlify (automatic)
- Vercel (automatic)
- GitHub Pages (automatic with custom domain)

### Service Worker Scope

The service worker is scoped to the root (`/`):
- Works for entire app
- Caches all app routes
- No configuration needed

### Testing Checklist

Before deploying:
- [ ] Icons created and placed in `public` folder
- [ ] Firebase config added to `firebase.js`
- [ ] App builds without errors (`npm run build`)
- [ ] Service worker registers (check DevTools)
- [ ] Manifest is valid (check DevTools → Application)
- [ ] Install prompt appears on supported browsers
- [ ] App works offline (at least UI loads)
- [ ] Updates work (change code, rebuild, check update prompt)

## Troubleshooting

### Install button doesn't appear

- Ensure you're on HTTPS (or localhost)
- Check manifest is valid in DevTools
- Icons must be present in `public` folder
- Try in Chrome/Edge (best PWA support)

### Service worker not registering

- Check browser console for errors
- Verify `npm install` completed successfully
- Clear cache and hard reload (Ctrl+Shift+R)
- Check if service worker is blocked in browser settings

### App doesn't work offline

- Service worker must be registered first
- Visit pages while online to cache them
- Check "Application → Cache Storage" in DevTools
- Verify cached resources are present

### Updates not showing

- Service worker updates on page load
- Try closing and reopening the app
- Clear service worker in DevTools
- Check if new build was deployed

## Browser Support

### Full PWA Support:
- Chrome (desktop & mobile)
- Edge
- Samsung Internet
- Brave
- Opera

### Partial Support:
- Safari (iOS/macOS) - works as "Add to Home Screen"
- Firefox - limited PWA features

### Not Supported:
- Internet Explorer

The app works as a regular web app in all browsers, even without PWA features.

## Performance Benefits

PWA features improve performance:

- **First load**: Downloads and caches all resources
- **Return visits**: 90% faster loading from cache
- **Offline**: Instant loading of cached pages
- **Updates**: Background updates don't slow down app

Users get a native app-like experience with web accessibility.

## Security

PWA security features:
- Requires HTTPS in production
- Service worker runs in isolated context
- Same-origin policy enforced
- User controls app permissions

## Further Reading

- [PWA Documentation](https://web.dev/progressive-web-apps/)
- [Vite PWA Plugin](https://vite-pwa-org.netlify.app/)
- [Workbox Documentation](https://developer.chrome.com/docs/workbox/)
- [Web App Manifest](https://web.dev/add-manifest/)

---

Your Flatmate Journal is now a fully-featured Progressive Web App ready for installation on any device!
