import React, { createContext, useContext, useEffect, useState } from 'react';
import { User as FirebaseUser, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';
import toast from 'react-hot-toast';
import { useLanguage } from './LanguageContext';

export interface User {
  uid: string;
  email: string;
  displayName: string;
  gender?: 'male' | 'female' | 'other';
  age?: number;
  createdAt: Date;
}

interface AuthContextType {
  currentUser: User | null;
  loading: boolean;
  isOnline: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string, gender?: string, age?: number) => Promise<void>;
  logout: () => Promise<void>;
  updateUserProfile: (data: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const { t } = useLanguage();

  useEffect(() => {
    // Monitor online/offline status
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    // Set a timeout to ensure loading doesn't get stuck
    const loadingTimeout = setTimeout(() => {
      console.warn('Auth loading timeout reached, setting loading to false');
      setLoading(false);
    }, 10000); // 10 second timeout
    
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser: FirebaseUser | null) => {
      console.log('Auth state changed:', firebaseUser ? 'User logged in' : 'User logged out');
      
      if (firebaseUser) {
        try {
          console.log('Fetching user data for:', firebaseUser.uid);
          const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
          
          if (userDoc.exists()) {
            const userData = userDoc.data();
            console.log('User data found:', userData);
            setCurrentUser({
              uid: firebaseUser.uid,
              email: firebaseUser.email!,
              displayName: userData.displayName || firebaseUser.displayName || '',
              gender: userData.gender,
              age: userData.age,
              createdAt: userData.createdAt?.toDate() || new Date()
            });
          } else {
            console.log('Creating new user document');
            // Create user document if it doesn't exist
            const newUser: User = {
              uid: firebaseUser.uid,
              email: firebaseUser.email!,
              displayName: firebaseUser.displayName || '',
              createdAt: new Date()
            };
            await setDoc(doc(db, 'users', firebaseUser.uid), newUser);
            setCurrentUser(newUser);
          }
        } catch (error: any) {
          console.error('Error fetching user data:', error);
          
          // Check if it's a network/offline error
          if (error.code === 'unavailable' || error.message?.includes('offline') || error.message?.includes('network')) {
            console.warn('Firebase is offline, using cached user data');
            // Don't show error toast for offline mode
            setCurrentUser({
              uid: firebaseUser.uid,
              email: firebaseUser.email!,
              displayName: firebaseUser.displayName || '',
              createdAt: new Date()
            });
          } else {
            console.error('Failed to load user data, but setting user anyway');
            // Set user even if there's an error to prevent blocking
            setCurrentUser({
              uid: firebaseUser.uid,
              email: firebaseUser.email!,
              displayName: firebaseUser.displayName || '',
              createdAt: new Date()
            });
            toast.error('Failed to load user data. Please check your connection.');
          }
        }
      } else {
        console.log('No user, setting currentUser to null');
        setCurrentUser(null);
      }
      
      console.log('Setting loading to false');
      setLoading(false);
    });

    return () => {
      clearTimeout(loadingTimeout);
      unsubscribe();
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const signup = async (email: string, password: string, name: string, gender?: string, age?: number) => {
    try {
      const { user } = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(user, { displayName: name });
      
      const userData: User = {
        uid: user.uid,
        email: user.email!,
        displayName: name,
        gender: gender as 'male' | 'female' | 'other' | undefined,
        age,
        createdAt: new Date()
      };

      await setDoc(doc(db, 'users', user.uid), userData);
      toast.success(t('accountCreated'));
    } catch (error: any) {
      toast.error(error.message || 'Failed to create account');
      throw error;
    }
  };

  const login = async (email: string, password: string) => {
    try {
      console.log('Attempting login for:', email);
      await signInWithEmailAndPassword(auth, email, password);
      console.log('Login successful');
      toast.success(t('loggedIn'));
    } catch (error: any) {
      console.error('Login failed:', error);
      toast.error(error.message || 'Failed to log in');
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      toast.success(t('loggedOut'));
    } catch (error: any) {
      toast.error('Failed to log out');
      throw error;
    }
  };

  const updateUserProfile = async (data: Partial<User>) => {
    if (!currentUser) return;

    try {
      await setDoc(doc(db, 'users', currentUser.uid), { ...data }, { merge: true });
      setCurrentUser(prev => prev ? { ...prev, ...data } : null);
      toast.success(t('profileUpdated'));
    } catch (error: any) {
      toast.error('Failed to update profile');
      throw error;
    }
  };

  const value: AuthContextType = {
    currentUser,
    loading,
    isOnline,
    login,
    signup,
    logout,
    updateUserProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}