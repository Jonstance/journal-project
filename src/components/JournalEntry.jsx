import { useState } from 'react';
import { db } from '../firebase';
import { doc, updateDoc, arrayUnion } from 'firebase/firestore';
import { useAuth } from '../contexts/AuthContext';
import { format } from 'date-fns';
import './JournalEntry.css';

const EMOJI_REACTIONS = ['👍', '❤️', '🎉', '💪', '🔥', '👏'];

export default function JournalEntry({ entry }) {
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(false);
  const { currentUser } = useAuth();

  const handleReaction = async (emoji) => {
    try {
      const entryRef = doc(db, 'entries', entry.id);
      const reactions = entry.reactions || {};
      const userReactions = reactions[emoji] || [];

      let updatedReactions;
      if (userReactions.includes(currentUser.id)) {
        // Remove reaction
        updatedReactions = {
          ...reactions,
          [emoji]: userReactions.filter(id => id !== currentUser.id)
        };
      } else {
        // Add reaction
        updatedReactions = {
          ...reactions,
          [emoji]: [...userReactions, currentUser.id]
        };
      }

      await updateDoc(entryRef, { reactions: updatedReactions });
    } catch (err) {
      console.error('Failed to add reaction:', err);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      setLoading(true);
      const entryRef = doc(db, 'entries', entry.id);

      await updateDoc(entryRef, {
        comments: arrayUnion({
          id: Date.now().toString(),
          userId: currentUser.id,
          username: currentUser.username,
          content: newComment.trim(),
          createdAt: new Date().toISOString()
        })
      });

      setNewComment('');
    } catch (err) {
      console.error('Failed to add comment:', err);
    } finally {
      setLoading(false);
    }
  };

  const getReactionCount = (emoji) => {
    return entry.reactions?.[emoji]?.length || 0;
  };

  const hasUserReacted = (emoji) => {
    return entry.reactions?.[emoji]?.includes(currentUser.id);
  };

  const formatDate = (dateString) => {
    try {
      return format(new Date(dateString), 'PPp');
    } catch {
      return dateString;
    }
  };

  return (
    <div className="journal-entry">
      <div className="entry-header">
        <div className="entry-author">
          <div className="author-avatar">
            {entry.username.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="author-name">{entry.username}</div>
            <div className="entry-date">{formatDate(entry.createdAt)}</div>
          </div>
        </div>
      </div>

      <div className="entry-content">
        {entry.content}
      </div>

      {entry.tags && entry.tags.length > 0 && (
        <div className="entry-tags">
          {entry.tags.map(tag => (
            <span key={tag} className="entry-tag">{tag}</span>
          ))}
        </div>
      )}

      <div className="entry-actions">
        <div className="reactions">
          {EMOJI_REACTIONS.map(emoji => {
            const count = getReactionCount(emoji);
            const reacted = hasUserReacted(emoji);
            return (
              <button
                key={emoji}
                className={`reaction-button ${reacted ? 'reacted' : ''}`}
                onClick={() => handleReaction(emoji)}
                title={`React with ${emoji}`}
              >
                {emoji}
                {count > 0 && <span className="reaction-count">{count}</span>}
              </button>
            );
          })}
        </div>

        <button
          className="comment-toggle"
          onClick={() => setShowComments(!showComments)}
        >
          💬 {entry.comments?.length || 0} {entry.comments?.length === 1 ? 'comment' : 'comments'}
        </button>
      </div>

      {showComments && (
        <div className="comments-section">
          {entry.comments && entry.comments.length > 0 && (
            <div className="comments-list">
              {entry.comments.map(comment => (
                <div key={comment.id} className="comment">
                  <div className="comment-author">{comment.username}</div>
                  <div className="comment-content">{comment.content}</div>
                  <div className="comment-date">{formatDate(comment.createdAt)}</div>
                </div>
              ))}
            </div>
          )}

          <form onSubmit={handleAddComment} className="comment-form">
            <input
              type="text"
              placeholder="Add a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              disabled={loading}
            />
            <button type="submit" disabled={loading || !newComment.trim()}>
              {loading ? 'Posting...' : 'Post'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
