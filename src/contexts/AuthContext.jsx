import { createContext, useContext, useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, doc, setDoc, getDoc } from 'firebase/firestore';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in (stored in localStorage)
    const storedUser = localStorage.getItem('flatmateUser');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (username) => {
    if (!username || username.trim() === '') {
      throw new Error('Username is required');
    }

    const cleanUsername = username.trim();
    const userId = cleanUsername.toLowerCase().replace(/\s+/g, '_');

    // Check if user exists, if not create user document
    const userRef = doc(db, 'users', userId);
    const userSnap = await getDoc(userRef);

    const userData = {
      id: userId,
      username: cleanUsername,
      createdAt: userSnap.exists() ? userSnap.data().createdAt : new Date().toISOString(),
      lastLogin: new Date().toISOString()
    };

    // Create or update user document
    await setDoc(userRef, userData, { merge: true });

    // Store user in state and localStorage
    setCurrentUser(userData);
    localStorage.setItem('flatmateUser', JSON.stringify(userData));

    return userData;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('flatmateUser');
  };

  const value = {
    currentUser,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
