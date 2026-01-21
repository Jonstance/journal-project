import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { useAuth } from '../contexts/AuthContext';
import CreateEntry from './CreateEntry';
import StickyNote from './StickyNote';
import InstallPrompt from './InstallPrompt';
import './Dashboard.css';

export default function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedWeek, setSelectedWeek] = useState(null);
  const { currentUser, logout } = useAuth();

  const getWeekKey = (date = new Date()) => {
    const year = date.getFullYear();
    const week = Math.ceil((date - new Date(year, 0, 1)) / (7 * 24 * 60 * 60 * 1000));
    return `${year}-W${week}`;
  };

  const getCurrentWeekKey = () => getWeekKey();

  const changeWeek = (offset) => {
    const current = selectedWeek || getCurrentWeekKey();
    const [year, weekStr] = current.split('-W');
    const weekNum = parseInt(weekStr);

    // Calculate new week
    const date = new Date(year, 0, 1);
    date.setDate(date.getDate() + (weekNum - 1) * 7 + offset * 7);

    setSelectedWeek(getWeekKey(date));
  };

  const goToCurrentWeek = () => {
    setSelectedWeek(null);
  };

  const isCurrentWeek = !selectedWeek || selectedWeek === getCurrentWeekKey();

  useEffect(() => {
    const weekKey = selectedWeek || getCurrentWeekKey();
    const q = query(collection(db, 'notes'), where('weekKey', '==', weekKey));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const notesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setNotes(notesData);
      setLoading(false);
    }, (error) => {
      console.error('Error fetching notes:', error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [selectedWeek]);

  const handleNotificationPermission = () => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission().then(permission => {
        if (permission === 'granted') {
          scheduleReminder();
        }
      });
    } else if (Notification.permission === 'granted') {
      scheduleReminder();
    }
  };

  const scheduleReminder = () => {
    // Schedule weekly reminder on Sunday at 8 PM
    const now = new Date();
    const reminder = new Date();
    reminder.setHours(20, 0, 0, 0);

    // Set to next Sunday
    const daysUntilSunday = (7 - now.getDay()) % 7;
    reminder.setDate(now.getDate() + daysUntilSunday);

    if (reminder <= now) {
      reminder.setDate(reminder.getDate() + 7);
    }

    const timeout = reminder - now;

    setTimeout(() => {
      new Notification('Flatmate Goals Reminder', {
        body: "Time to review this week's goals and plan for next week!",
        icon: '/icon.svg'
      });

      // Reschedule for next week
      setInterval(() => {
        new Notification('Flatmate Goals Reminder', {
          body: "Time to review this week's goals and plan for next week!",
          icon: '/icon.svg'
        });
      }, 7 * 24 * 60 * 60 * 1000);
    }, timeout);
  };

  useEffect(() => {
    handleNotificationPermission();
  }, []);

  const displayWeek = selectedWeek || getCurrentWeekKey();
  const [year, weekNum] = displayWeek.split('-W');

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <div>
            <h1>Flatmate Goals Board</h1>
            <div className="week-navigation">
              <button onClick={() => changeWeek(-1)} className="week-nav-btn" title="Previous week">
                ←
              </button>
              <div className="week-info-container">
                <p className="week-info">Week {weekNum} of {year}</p>
                {!isCurrentWeek && (
                  <button onClick={goToCurrentWeek} className="current-week-btn">
                    Go to Current Week
                  </button>
                )}
              </div>
              <button onClick={() => changeWeek(1)} className="week-nav-btn" title="Next week">
                →
              </button>
            </div>
          </div>
          <div className="header-actions">
            <span className="username">Hello, {currentUser.username}!</span>
            <button onClick={logout} className="logout-button">Logout</button>
          </div>
        </div>
      </header>

      <div className="dashboard-content">
        {isCurrentWeek && <CreateEntry onNoteCreated={() => {}} />}

        <div className="notes-board">
          {loading ? (
            <div className="loading">Loading notes...</div>
          ) : notes.length === 0 ? (
            <div className="empty-state">
              <p>{isCurrentWeek ? "No goals for this week yet. Add your first task above!" : "No goals were set for this week."}</p>
            </div>
          ) : (
            <div className="notes-grid">
              {notes.map((note, index) => (
                <StickyNote key={note.id} note={note} noteIndex={index} isCurrentWeek={isCurrentWeek} />
              ))}
            </div>
          )}
        </div>
      </div>

      <InstallPrompt />
    </div>
  );
}
