import { useState } from 'react';
import { db } from '../firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { useAuth } from '../contexts/AuthContext';
import './StickyNote.css';

const NOTE_COLORS = ['#fef68a', '#a7f3d0', '#fbb6ce', '#bfdbfe', '#ddd6fe', '#fed7aa'];

export default function StickyNote({ note, noteIndex, isCurrentWeek = true }) {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const { currentUser } = useAuth();

  const isOwnNote = note.userId === currentUser.id;
  const noteColor = NOTE_COLORS[noteIndex % NOTE_COLORS.length];
  const canEdit = isCurrentWeek && isOwnNote;

  const handleToggleComplete = async (itemId) => {
    if (!isCurrentWeek) return; // Can't edit past weeks

    try {
      const noteRef = doc(db, 'notes', note.id);
      const updatedItems = note.items.map(item =>
        item.id === itemId ? { ...item, completed: !item.completed } : item
      );

      await updateDoc(noteRef, {
        items: updatedItems,
        updatedAt: new Date().toISOString()
      });
    } catch (err) {
      console.error('Failed to toggle item:', err);
    }
  };

  const handleStartEdit = (item) => {
    if (!canEdit) return;
    setEditingId(item.id);
    setEditText(item.text);
  };

  const handleSaveEdit = async (itemId) => {
    if (!editText.trim()) return;

    try {
      const noteRef = doc(db, 'notes', note.id);
      const updatedItems = note.items.map(item =>
        item.id === itemId ? { ...item, text: editText.trim() } : item
      );

      await updateDoc(noteRef, {
        items: updatedItems,
        updatedAt: new Date().toISOString()
      });

      setEditingId(null);
      setEditText('');
    } catch (err) {
      console.error('Failed to update item:', err);
    }
  };

  const handleDeleteItem = async (itemId) => {
    try {
      const noteRef = doc(db, 'notes', note.id);
      const updatedItems = note.items.filter(item => item.id !== itemId);

      await updateDoc(noteRef, {
        items: updatedItems,
        updatedAt: new Date().toISOString()
      });
    } catch (err) {
      console.error('Failed to delete item:', err);
    }
  };

  const completedCount = note.items.filter(item => item.completed).length;
  const totalCount = note.items.length;

  return (
    <div className="sticky-note" style={{ backgroundColor: noteColor }}>
      <div className="note-header">
        <h3 className="note-username">{note.username}</h3>
        <div className="note-progress">
          {completedCount}/{totalCount}
        </div>
      </div>

      <div className="note-content">
        {note.items.length === 0 ? (
          <p className="empty-note">No goals for this week yet...</p>
        ) : (
          <ul className="checklist">
            {note.items.map((item) => (
              <li key={item.id} className={`checklist-item ${item.completed ? 'completed' : ''}`}>
                <div className="item-content">
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => handleToggleComplete(item.id)}
                    className="checkbox"
                    disabled={!isCurrentWeek}
                  />

                  {editingId === item.id && isOwnNote ? (
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onBlur={() => handleSaveEdit(item.id)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSaveEdit(item.id)}
                      className="edit-input"
                      autoFocus
                    />
                  ) : (
                    <span
                      className="item-text"
                      onDoubleClick={() => canEdit && handleStartEdit(item)}
                    >
                      {item.text}
                    </span>
                  )}
                </div>

                {canEdit && editingId !== item.id && (
                  <div className="item-actions">
                    <button
                      onClick={() => handleStartEdit(item)}
                      className="edit-btn"
                      title="Edit"
                    >
                      ✎
                    </button>
                    <button
                      onClick={() => handleDeleteItem(item.id)}
                      className="delete-btn"
                      title="Delete"
                    >
                      ×
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="note-footer">
        <span className="week-label">Week {note.weekKey.split('-W')[1]}</span>
      </div>
    </div>
  );
}
