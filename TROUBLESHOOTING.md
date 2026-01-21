# Troubleshooting Guide

## "Missing or insufficient permissions" Error

This is the most common error when setting up the app. Here's how to fix it:

### Cause
You're using the wrong Firestore security rules. The rules are checking for Firebase Authentication, but this app uses simple username login.

### Solution

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Click "Firestore Database" in the left menu
4. Click the "Rules" tab
5. Replace ALL the content with these rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow everyone to read all documents
    match /{document=**} {
      allow read: if true;
    }

    // Users can create and update their profiles
    match /users/{userId} {
      allow create, update: if true;
      allow delete: if false;
    }

    // Anyone can create and update entries (for reactions/comments)
    match /entries/{entryId} {
      allow create, update: if true;
      allow delete: if false;
    }
  }
}
```

6. Click "Publish"
7. Wait 5-10 seconds for rules to take effect
8. Refresh your app and try logging in again

### Why This Happens

The app uses **simple username authentication** (no passwords, stored in localStorage), NOT Firebase Authentication.

❌ **Wrong rules** (will cause errors):
```javascript
function isAuthenticated() {
  return request.auth != null;  // This is always null!
}
```

✅ **Correct rules**:
```javascript
allow create, update: if true;  // No auth check needed
```

---

## Other Common Issues

### Firebase Config Not Set

**Error:** "Firebase: No Firebase App '[DEFAULT]' has been created"

**Solution:**
1. Open `src/firebase.js`
2. Replace the placeholder values with your actual Firebase config
3. Get config from Firebase Console → Project Settings → Your apps

### Icons Not Showing (PWA)

**Problem:** Install button doesn't appear, or icons are broken

**Solution:**
1. Open `generate-icons.html` in a browser
2. Right-click each canvas image
3. Save as PNG to `public` folder:
   - `icon-192.png`
   - `icon-512.png`
   - `icon.png`
4. Rebuild the app: `npm run build`

See [ICON_INSTRUCTIONS.md](./ICON_INSTRUCTIONS.md) for details.

### Can't Install Dependencies

**Error:** "ERESOLVE unable to resolve dependency tree"

**Solution:**
```bash
npm install --legacy-peer-deps
```

The `--legacy-peer-deps` flag is required due to React 19 compatibility with react-quill.

### Service Worker Not Registering (PWA)

**Problem:** "Failed to register service worker"

**Solutions:**
1. Check browser console for specific errors
2. Make sure you're on HTTPS or localhost
3. Clear cache and hard reload (Ctrl+Shift+R)
4. Try in Chrome or Edge (best PWA support)

### App Not Working Offline

**Problem:** Blank screen when offline

**Explanation:** This is expected behavior:
- First visit requires internet (to load and cache files)
- After first visit, UI will load offline
- Creating new entries requires internet
- Viewing cached entries works offline

**To test offline mode:**
1. Visit the app while online
2. Navigate around (to cache pages)
3. Go offline (Chrome DevTools → Network → Offline)
4. Refresh - app UI should load
5. Previously viewed entries should be visible

### Real-time Updates Not Working

**Problem:** New entries don't appear automatically

**Solutions:**
1. Check internet connection
2. Verify Firebase config is correct
3. Check browser console for errors
4. Make sure Firestore rules allow reads: `allow read: if true;`
5. Try refreshing the page

### Daily Reminders Not Showing

**Problem:** No notification at 8 PM

**Solutions:**
1. Check if browser notifications are allowed
2. Grant permission when prompted
3. Check browser notification settings
4. Note: Notifications only work when app is open or installed
5. May not work on all browsers (works best in Chrome)

### Build Fails

**Error during `npm run build`**

**Solutions:**
1. Delete `node_modules` and reinstall:
   ```bash
   rm -rf node_modules package-lock.json
   npm install --legacy-peer-deps
   ```
2. Check for syntax errors in your code
3. Make sure all imports are correct
4. Check that Firebase config is valid JavaScript

### Port Already in Use

**Error:** "Port 5173 is already in use"

**Solutions:**
1. Kill the existing process:
   ```bash
   # macOS/Linux
   lsof -ti:5173 | xargs kill

   # Windows
   netstat -ano | findstr :5173
   taskkill /PID <PID> /F
   ```
2. Or use a different port:
   ```bash
   npm run dev -- --port 3000
   ```

### Firebase Quota Exceeded

**Error:** "Quota exceeded"

**Explanation:** Free tier limits:
- 1 GB total storage
- 10 GB/month network egress
- 50,000 reads/day
- 20,000 writes/day

**Solutions:**
1. Delete old test data
2. Optimize queries
3. Upgrade to Firebase Blaze plan (pay-as-you-go)

---

## Getting Help

If you're still stuck:

1. **Check browser console** (F12) for specific error messages
2. **Check Firebase Console** → Firestore Database → Usage for quotas
3. **Review documentation:**
   - [FIREBASE_QUICKSTART.md](./FIREBASE_QUICKSTART.md)
   - [SETUP.md](./SETUP.md)
   - [PWA_GUIDE.md](./PWA_GUIDE.md)

## Quick Checklist

Before asking for help, verify:
- [ ] Dependencies installed: `npm install --legacy-peer-deps`
- [ ] Firebase config added to `src/firebase.js`
- [ ] Firestore Database enabled in Firebase Console
- [ ] Correct security rules published (the ones from this guide)
- [ ] PWA icons created (if using PWA features)
- [ ] Running on localhost or HTTPS (for PWA)
- [ ] Browser console checked for errors

---

Most issues can be resolved by:
1. Using the correct Firestore rules
2. Adding Firebase config
3. Using `--legacy-peer-deps` when installing
4. Creating PWA icons
