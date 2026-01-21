import { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc, doc, getDoc, setDoc } from 'firebase/firestore';
import { useAuth } from '../contexts/AuthContext';
import './CreateEntry.css';

export default function CreateEntry({ onNoteCreated }) {
  const [newItem, setNewItem] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { currentUser } = useAuth();

  const getWeekKey = () => {
    const now = new Date();
    const year = now.getFullYear();
    const week = Math.ceil((now - new Date(year, 0, 1)) / (7 * 24 * 60 * 60 * 1000));
    return `${year}-W${week}`;
  };

  const handleAddItem = async (e) => {
    e.preventDefault();

    if (!newItem.trim()) {
      setError('Please enter a task');
      return;
    }

    try {
      setError('');
      setLoading(true);

      const weekKey = getWeekKey();
      const noteId = `${currentUser.id}_${weekKey}`;
      const noteRef = doc(db, 'notes', noteId);

      // Get existing note or create new one
      const noteSnap = await getDoc(noteRef);
      const existingItems = noteSnap.exists() ? noteSnap.data().items : [];

      const newItemObj = {
        id: Date.now().toString(),
        text: newItem.trim(),
        completed: false,
        createdAt: new Date().toISOString()
      };

      await setDoc(noteRef, {
        userId: currentUser.id,
        username: currentUser.username,
        weekKey,
        items: [...existingItems, newItemObj],
        updatedAt: new Date().toISOString()
      }, { merge: true });

      setNewItem('');

      if (onNoteCreated) {
        onNoteCreated();
      }
    } catch (err) {
      setError('Failed to add item: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-item-form">
      <h3>Add to Your Weekly Goals</h3>
      <form onSubmit={handleAddItem}>
        <div className="input-group">
          <input
            type="text"
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            placeholder="What do you want to accomplish this week?"
            disabled={loading}
            className="item-input"
          />
          <button type="submit" disabled={loading} className="add-button">
            {loading ? 'Adding...' : '+ Add'}
          </button>
        </div>
        {error && <div className="error-message">{error}</div>}
      </form>
    </div>
  );
}
