# Sticky Notes Board Update

The Flatmate Journal has been transformed into a **Sticky Notes Goals Board** where each flatmate has their own colorful sticky note with weekly checklists!

## What Changed

### New Features

1. **Weekly Sticky Notes**
   - Each flatmate gets their own sticky note
   - Notes display in a colorful grid (yellow, green, pink, blue, purple, orange)
   - Slight rotation effect for authentic sticky note look

2. **Weekly Checklists**
   - Add tasks/goals for the week
   - Check off completed items
   - Edit tasks (double-click or use edit button)
   - Delete tasks you no longer need
   - Progress tracker shows X/Y completed

3. **Automatic Weekly Reset**
   - Notes are organized by week number (e.g., Week 3 of 2026)
   - Each week starts fresh automatically
   - Old weeks' notes are preserved in database but not shown

4. **Simplified Interface**
   - Clean input form at top to add tasks
   - Grid layout of sticky notes
   - Each note shows username and progress
   - Hover effects and smooth animations

### How It Works

**Data Structure:**
- Collection: `notes`
- Document ID: `{userId}_{weekKey}` (e.g., `john_2026-W3`)
- Fields:
  - `userId`: User's ID
  - `username`: User's display name
  - `weekKey`: Week identifier (YYYY-WWweek)
  - `items`: Array of checklist items
    - `id`: Unique item ID
    - `text`: Task description
    - `completed`: Boolean
    - `createdAt`: Timestamp
  - `updatedAt`: Last modified timestamp

**Week Calculation:**
```javascript
const year = now.getFullYear();
const week = Math.ceil((now - new Date(year, 0, 1)) / (7 * 24 * 60 * 60 * 1000));
const weekKey = `${year}-W${week}`;
```

### User Experience

1. **Add a Task:**
   - Type in the input field at the top
   - Click "+ Add" or press Enter
   - Task appears on your sticky note immediately

2. **Complete a Task:**
   - Click the checkbox next to any item
   - Completed items get crossed out
   - Progress counter updates automatically

3. **Edit a Task:**
   - Double-click the task text, or
   - Hover and click the edit (✎) button
   - Type your changes and press Enter or click outside

4. **Delete a Task:**
   - Hover over the task
   - Click the delete (×) button
   - Task is removed immediately

5. **See Others' Progress:**
   - All flatmates' notes appear in the grid
   - You can check off tasks on any note
   - Color-coded for easy identification
   - Real-time sync across devices

### Sticky Note Colors

Notes cycle through 6 colors:
1. Yellow (#fef68a)
2. Green (#a7f3d0)
3. Pink (#fbb6ce)
4. Blue (#bfdbfe)
5. Purple (#ddd6fe)
6. Orange (#fed7aa)

Colors are assigned based on note position, creating a visually appealing board.

### Components

**New:**
- `StickyNote.jsx` - Individual sticky note with checklist
- `StickyNote.css` - Sticky note styling with rotation effects

**Updated:**
- `CreateEntry.jsx` - Now adds checklist items instead of journal entries
- `Dashboard.jsx` - Shows grid of sticky notes instead of journal feed
- `Dashboard.css` - Grid layout with cork board background

**Removed (no longer used):**
- `JournalEntry.jsx` - Old journal entry display
- Tags system - Simplified to just checklists

## Updated Firestore Rules

Make sure your Firestore rules include the `notes` collection:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read: if true;
    }

    match /users/{userId} {
      allow create, update: if true;
      allow delete: if false;
    }

    // NEW: Weekly notes collection
    match /notes/{noteId} {
      allow create, update: if true;
      allow delete: if false;
    }
  }
}
```

## Notifications

Changed from daily reminders to **weekly reminders**:
- Triggers every Sunday at 8 PM
- Message: "Time to review this week's goals and plan for next week!"
- Helps flatmates reflect and plan ahead

## Responsive Design

- **Desktop:** Grid of sticky notes (3-4 per row)
- **Tablet:** 2-3 notes per row
- **Mobile:** 1 note per row (full width)
- Notes don't rotate on mobile for better readability

## Tips for Users

1. **Keep it simple:** Add 3-7 goals per week
2. **Be specific:** "Go to gym 3x" instead of "exercise more"
3. **Check in daily:** Mark off completed tasks as you go
4. **Review Sunday:** See what you accomplished, plan for next week
5. **Support each other:** Check your flatmates' notes and encourage them!

## Development Notes

### Key Files Changed:
- `src/components/CreateEntry.jsx` - New add item form
- `src/components/StickyNote.jsx` - New sticky note component
- `src/components/Dashboard.jsx` - Notes grid layout
- `src/components/Dashboard.css` - Cork board style
- `src/components/StickyNote.css` - Sticky note styling

### Database Migration:
If you had the old journal entries in `entries` collection, they're still there but not displayed. The app now uses the `notes` collection.

To clean up old data:
```javascript
// Optional: Delete old entries collection
// (Do this in Firebase Console → Firestore Database)
```

### Completed Enhancements:
- [x] **View previous weeks' notes** - Navigate with ← → buttons
- [x] **Week navigation** - Browse all past and future weeks
- [x] **Read-only past weeks** - View history without accidental changes
- [x] **Current week indicator** - Always know which week you're viewing

### Future Enhancements:
- [ ] Weekly summary/achievements view
- [ ] Goal categories/tags
- [ ] Streak tracking
- [ ] Shared group goals
- [ ] Export week as PDF
- [ ] Celebration animations on completion
- [ ] Week picker calendar
- [ ] Weekly statistics dashboard

---

Enjoy your new Sticky Notes Goals Board! 📝✨
