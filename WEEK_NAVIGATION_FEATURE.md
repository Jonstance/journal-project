# Week Navigation Feature

Now you can browse through all your past weeks' goals! 📅

## What's New

### Week Navigation Controls

At the top of the dashboard, you'll see:
- **← Previous Week** button
- **Week X of YYYY** display
- **→ Next Week** button
- **Go to Current Week** button (when viewing past weeks)

### How to Use

1. **View Past Weeks:**
   - Click the **←** button to go back in time
   - See what goals were set in previous weeks
   - See completion status for each week

2. **View Future Weeks:**
   - Click the **→** button to go forward
   - Plan ahead (though you can only add tasks to current week)

3. **Return to Current Week:**
   - Click "Go to Current Week" button
   - Or keep clicking → until you reach this week

### Behavior

**Current Week (editable):**
- Add new tasks
- Check off completed items
- Edit existing tasks
- Delete tasks
- Full functionality

**Past Weeks (read-only):**
- View all goals from that week
- See completion status
- **Cannot** add, edit, delete, or check off items
- Preserved exactly as they were

**Future Weeks:**
- No goals yet (they'll appear when that week arrives)
- Cannot add goals to future weeks

### Technical Details

**Week Calculation:**
```javascript
const getWeekKey = (date = new Date()) => {
  const year = date.getFullYear();
  const week = Math.ceil((date - new Date(year, 0, 1)) / (7 * 24 * 60 * 60 * 1000));
  return `${year}-W${week}`;
};
```

**Week Format:**
- Example: `2026-W3` = Week 3 of 2026
- Stored in database as `weekKey`
- Automatically calculated from current date

**Navigation State:**
- `selectedWeek`: null (current week) or specific week key
- Changes trigger new database query
- Real-time updates still work for current week

### UI Changes

**Header:**
- Week navigation controls added below title
- Current week indicator
- "Go to Current Week" button appears when viewing past weeks

**Add Task Form:**
- Only visible on current week
- Hidden when viewing past weeks
- Prevents confusion about where tasks are added

**Sticky Notes:**
- Past weeks: Checkboxes disabled, no edit/delete buttons
- Current week: Full interactivity
- Visual indication remains the same

### Examples

**Viewing Current Week (Week 3):**
```
← | Week 3 of 2026 | →
[Add to Your Weekly Goals form visible]
[Your sticky note - fully editable]
[Flatmate sticky notes - can check off items]
```

**Viewing Past Week (Week 1):**
```
← | Week 1 of 2026 | →
    [Go to Current Week]
[Add to Your Weekly Goals form hidden]
[Your sticky note - read-only, shows what you completed]
[Flatmate sticky notes - read-only]
```

### Benefits

1. **Track Progress:** See how you've improved over weeks
2. **Accountability:** Review what you accomplished
3. **Patterns:** Identify recurring goals
4. **History:** Never lose your goals
5. **Motivation:** See your progress over time

### Mobile Responsive

Week navigation works great on mobile:
- Compact navigation controls
- Touch-friendly buttons
- Responsive text sizing
- Easy to navigate with thumbs

### Performance

- Only loads one week at a time
- Fast database queries with `weekKey` index
- Real-time updates only for current week
- Efficient week calculation

### Future Enhancements

Possible additions:
- [ ] Week picker (dropdown calendar)
- [ ] "Jump to week" input
- [ ] Weekly statistics (completion %, total goals)
- [ ] Week comparison view
- [ ] Export specific week as PDF
- [ ] Search across all weeks
- [ ] Weekly trends graph
- [ ] Month view (4-5 weeks at once)

## Usage Tips

1. **Weekly Review:** Every Sunday, browse past weeks to see progress
2. **Pattern Recognition:** Look for goals that keep appearing
3. **Celebrate Wins:** Review completed weeks for motivation
4. **Learn from Misses:** See which goals you didn't complete
5. **Plan Better:** Use past weeks to set realistic future goals

---

Your goals are now permanently saved and always accessible! 🎯✨
