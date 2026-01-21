# Flatmate Journal Setup Guide

A collaborative journal web app where you and your flatmates can share daily progress.

## Features

- **Progressive Web App (PWA)** - Install on any device, works offline
- Simple username-based authentication
- Rich text editor for journal entries
- Tag/category system for organizing entries
- Reactions and comments on entries
- Real-time updates with Firebase
- Daily reminder notifications
- Filter entries by user or tags
- Responsive design
- Offline support with service worker caching

## Prerequisites

- Node.js (v16 or higher)
- A Firebase account (free tier works great)

## Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" and follow the setup wizard
3. Once created, click on the web icon (`</>`) to add a web app
4. Register your app with a nickname (e.g., "Flatmate Journal")
5. Copy the Firebase configuration object

6. In your project, open `src/firebase.js` and replace the placeholder values with your Firebase config:

```javascript
const firebaseConfig = {
  apiKey: "your-api-key-here",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id"
};
```

7. In Firebase Console, go to "Build" > "Firestore Database"
8. Click "Create database"
9. Start in **test mode** (you can add security rules later)
10. Choose a location close to you

## Security Rules (Important!)

After testing, update your Firestore security rules:

1. Go to Firestore Database > Rules
2. Replace with these rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read all documents
    match /{document=**} {
      allow read: if true;
    }

    // Users collection
    match /users/{userId} {
      allow create, update: if true;
      allow delete: if false;
    }

    // Entries collection
    match /entries/{entryId} {
      allow create: if true;
      allow update: if true;
      allow delete: if request.auth != null;
    }
  }
}
```

## Installation

1. Install dependencies:
```bash
npm install --legacy-peer-deps
```

2. Set up PWA icons (see [ICON_INSTRUCTIONS.md](./ICON_INSTRUCTIONS.md)):
   - Open `generate-icons.html` in a browser
   - Save the generated icons to the `public` folder
   - Icons required: `icon-192.png`, `icon-512.png`, `icon.png`

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to the URL shown (usually `http://localhost:5173`)

**Note:** The app is now a Progressive Web App (PWA). See [PWA_GUIDE.md](./PWA_GUIDE.md) for complete PWA features and installation instructions.

## Production Deployment

### Option 1: Firebase Hosting (Recommended)

1. Install Firebase CLI:
```bash
npm install -g firebase-tools
```

2. Login to Firebase:
```bash
firebase login
```

3. Initialize Firebase hosting:
```bash
firebase init hosting
```
- Choose your project
- Set public directory to: `dist`
- Configure as single-page app: `Yes`
- Don't overwrite `dist/index.html` if asked

4. Build and deploy:
```bash
npm run build
firebase deploy
```

### Option 2: Other Platforms

Build the app:
```bash
npm run build
```

Then deploy the `dist` folder to:
- Netlify
- Vercel
- GitHub Pages
- Any static hosting service

## Usage

1. First user enters their username to create an account
2. Write daily progress entries with rich text formatting
3. Add tags to categorize entries
4. React to and comment on other flatmates' entries
5. Filter by user or tags to find specific content
6. Allow notifications for daily reminders (optional)

## Daily Reminders

The app requests notification permission and sends a daily reminder at 8 PM to encourage journaling. You can:

- Grant permission when prompted
- Deny if you don't want reminders
- Change browser notification settings anytime

## Tips

- **Custom Tags**: Besides predefined tags, you can create custom ones
- **Rich Formatting**: Use the editor toolbar for headings, lists, bold, italic, etc.
- **Mobile Friendly**: The app works great on phones and tablets
- **Real-time Updates**: No need to refresh - new entries appear automatically

## Troubleshooting

### Can't see other users' entries?

- Check that Firestore rules allow reading
- Make sure all users are connected to the same Firebase project

### Notifications not working?

- Check browser notification permissions
- Some browsers block notifications on localhost - try deployed version

### Build fails?

- Clear `node_modules` and reinstall: `rm -rf node_modules package-lock.json && npm install`
- Make sure you're using Node.js v16 or higher

## Project Structure

```
flatmate-journal/
├── src/
│   ├── components/         # React components
│   │   ├── Login.jsx      # Login screen
│   │   ├── Dashboard.jsx  # Main dashboard
│   │   ├── CreateEntry.jsx # Entry creation form
│   │   └── JournalEntry.jsx # Individual entry display
│   ├── contexts/          # React contexts
│   │   └── AuthContext.jsx # Authentication state
│   ├── firebase.js        # Firebase configuration
│   ├── App.jsx           # Main app component
│   └── main.jsx          # Entry point
└── package.json          # Dependencies
```

## Future Enhancements

Some ideas to extend the app:

- Image uploads in entries
- Search functionality
- Weekly/monthly summary views
- Export journal as PDF
- Email digests
- Private entries option
- Streaks and progress tracking

---

Happy journaling!
