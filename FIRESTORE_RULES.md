# Firestore Security Rules

## For Simple Username Authentication (Current Setup)

Use these rules since we're using simple username login (not Firebase Auth):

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

    // Weekly notes - anyone can create and update (for checklist items)
    match /notes/{noteId} {
      allow create, update: if true;
      allow delete: if false;
    }

    // Legacy entries collection (if you had the old journal version)
    match /entries/{entryId} {
      allow create, update: if true;
      allow delete: if false;
    }
  }
}
```

**How to apply:**
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to Firestore Database → Rules tab
4. Replace the content with the rules above
5. Click "Publish"

## Security Notes

These rules are appropriate for:
- Small, trusted groups (flatmates)
- Private deployments
- Development/testing

**Why these rules are safe for flatmates:**
- Only people who know your app URL can access it
- Reads are public (everyone can see entries)
- Writes are public (anyone can create entries)
- No delete permissions (prevents accidental data loss)
- Suitable for trusted groups who share the same living space

## For Production with More Security

If you want to add Firebase Authentication later:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Helper function
    function isSignedIn() {
      return request.auth != null;
    }

    // Allow everyone to read
    match /{document=**} {
      allow read: if true;
    }

    match /users/{userId} {
      allow create, update: if isSignedIn();
      allow delete: if false;
    }

    match /entries/{entryId} {
      allow create: if isSignedIn();
      allow update: if isSignedIn();
      allow delete: if isSignedIn() &&
                       resource.data.userId == request.auth.uid;
    }
  }
}
```

**Note:** This requires implementing Firebase Authentication (email/password, Google Sign-in, etc.)

## Troubleshooting

**Error: "Missing or insufficient permissions"**
- Make sure you're using the first set of rules (Simple Username Authentication)
- Check that rules are published in Firebase Console
- Wait a few seconds after publishing for rules to take effect
- Clear browser cache and try again

**Want to test rules?**
1. Firebase Console → Firestore Database → Rules tab
2. Click "Rules Playground"
3. Test read/write operations

## Current Authentication Flow

Your app uses:
1. User enters username
2. Stored in localStorage
3. User document created in Firestore
4. No Firebase Auth involved

This is why you need the simpler rules that don't check `request.auth`.
