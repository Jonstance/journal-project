# Firebase Quick Setup Guide

Follow these steps to get your Firebase backend up and running:

## 1. Create Firebase Project

1. Visit [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name: "flatmate-journal" (or your choice)
4. Disable Google Analytics (optional for this project)
5. Click "Create project"

## 2. Register Web App

1. On the project overview page, click the web icon (`</>`)
2. Register app nickname: "Flatmate Journal Web App"
3. Don't check "Firebase Hosting" yet (we'll set this up later if needed)
4. Click "Register app"
5. **Copy the firebaseConfig object** - you'll need this next!

It looks like this:
```javascript
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456:web:abc123"
};
```

## 3. Configure Your App

Open `src/firebase.js` in your project and replace the placeholder values with your actual Firebase config values.

## 4. Enable Firestore Database

1. In Firebase Console, click "Build" in the left sidebar
2. Click "Firestore Database"
3. Click "Create database"
4. Choose "Start in test mode" (we'll add security rules later)
5. Select your database location (choose closest to your users)
6. Click "Enable"

## 5. Test Your Setup

Start your development server:
```bash
npm run dev
```

Open the app and try to login with a username. If it works, your Firebase is set up correctly!

## 6. Add Security Rules (Important!)

After testing, update Firestore security rules:

1. Go to Firestore Database > Rules tab
2. Replace the content with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow everyone to read all documents
    match /{document=**} {
      allow read: if true;
    }

    // Users can create/update their profile
    match /users/{userId} {
      allow create, update: if true;
      allow delete: if false;
    }

    // Anyone can create entries
    // Anyone can update entries (for reactions/comments)
    match /entries/{entryId} {
      allow create, update: if true;
      allow delete: if false;
    }
  }
}
```

3. Click "Publish"

## ⚠️ Important: Use the Correct Rules!

**ONLY use the rules shown above** (Step 2). They are designed for the simple username authentication this app uses.

### ❌ Common Mistake: Using Firebase Auth Rules

**DO NOT use these rules** - they require Firebase Authentication and will cause "Missing or insufficient permissions" errors:

```javascript
// ❌ DON'T USE - This won't work with username-only login
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isAuthenticated() {
      return request.auth != null;  // This is always null without Firebase Auth
    }
    // ... these rules will block all operations
  }
}
```

**Why?** This app uses simple username login (stored in localStorage), NOT Firebase Authentication. Rules that check `request.auth` will always fail.

**If you get permission errors**, make sure you're using the first set of rules from Step 2 above.

For more details, see [FIRESTORE_RULES.md](./FIRESTORE_RULES.md).

## Troubleshooting

**Error: "Firebase: Error (auth/api-key-not-valid)"**
- Check that you copied the apiKey correctly from Firebase Console

**Error: "Missing or insufficient permissions"**
- You're using the wrong Firestore rules
- Go to Firestore Database → Rules and use the rules from Step 2 above
- Make sure you're NOT using rules with `isAuthenticated()` or `request.auth`
- Click "Publish" after updating rules

**Can't create entries or login fails**
- Make sure Firestore is enabled
- Check browser console for specific error messages
- Verify Firestore rules allow writes (see rules in Step 2)

**No real-time updates**
- Check your internet connection
- Verify Firebase config is correct
- Check browser console for WebSocket errors

## You're Done!

Your Firebase backend is now ready. All flatmates can use the same app by accessing it at the same URL.

For production deployment, see [SETUP.md](./SETUP.md).
