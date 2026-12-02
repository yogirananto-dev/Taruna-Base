import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  sendEmailVerification,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db, emailToKey, PRIMARY_ADMIN_EMAIL } from '../firebase';

export type AuthRoleStatus =
  | 'loading'
  | 'public'
  | 'unverified'
  | 'non_editor'
  | 'editor'
  | 'admin';

export interface EditorProfile {
  email: string;
  nama: string;
  jabatan?: string;
  active: boolean;
}

interface AuthContextValue {
  user: User | null;
  authStatus: AuthRoleStatus;
  editorProfile: EditorProfile | null;
  canEdit: boolean;
  isAdmin: boolean;
  loginWithEmailPassword: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  sendVerification: () => Promise<void>;
  refreshAuthStatus: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [authStatus, setAuthStatus] = useState<AuthRoleStatus>('loading');
  const [editorProfile, setEditorProfile] = useState<EditorProfile | null>(null);

  const resolveUserRole = useCallback(async (currentUser: User | null) => {
    if (!currentUser) {
      setUser(null);
      setEditorProfile(null);
      setAuthStatus('public');
      return;
    }

    setUser(currentUser);

    if (!currentUser.emailVerified) {
      setEditorProfile(null);
      setAuthStatus('unverified');
      return;
    }

    const emailLower = (currentUser.email || '').trim().toLowerCase();
    if (!emailLower) {
      setEditorProfile(null);
      setAuthStatus('non_editor');
      return;
    }

    try {
      // 1. Cek bootstrap admin atau dokumen /admins/{uid}
      if (emailLower === PRIMARY_ADMIN_EMAIL) {
        setEditorProfile({
          email: emailLower,
          nama: currentUser.displayName || 'Administrator Utama',
          jabatan: 'Admin Kesiswaan',
          active: true,
        });
        setAuthStatus('admin');
        return;
      }

      try {
        const adminSnap = await getDoc(doc(db, 'admins', currentUser.uid));
        if (adminSnap.exists()) {
          const data = adminSnap.data();
          setEditorProfile({
            email: emailLower,
            nama: String(data.nama || currentUser.displayName || 'Administrator'),
            jabatan: 'Admin Kesiswaan',
            active: true,
          });
          setAuthStatus('admin');
          return;
        }
      } catch {
        // Lanjut periksa daftar editor jika dokumen admin tidak tersedia
      }

      // 2. Cek daftar izin editor /editors/{emailKey}
      const key = emailToKey(emailLower);
      const editorSnap = await getDoc(doc(db, 'editors', key));
      if (editorSnap.exists()) {
        const data = editorSnap.data();
        if (data.active === true && String(data.email || '').toLowerCase() === emailLower) {
          setEditorProfile({
            email: emailLower,
            nama: String(data.nama || currentUser.displayName || 'Editor Terdaftar'),
            jabatan: data.jabatan ? String(data.jabatan) : 'Editor Buku Induk',
            active: true,
          });
          setAuthStatus('editor');
          return;
        }
      }

      setEditorProfile(null);
      setAuthStatus('non_editor');
    } catch (error) {
      console.error('Gagal memverifikasi peran editor:', error);
      setEditorProfile(null);
      setAuthStatus('non_editor');
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      void resolveUserRole(firebaseUser);
    });
    return () => unsubscribe();
  }, [resolveUserRole]);

  const loginWithEmailPassword = async (email: string, password: string) => {
    const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
    await resolveUserRole(credential.user);
  };

  const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    const credential = await signInWithPopup(auth, provider);
    await resolveUserRole(credential.user);
  };

  const sendVerification = async () => {
    if (auth.currentUser && !auth.currentUser.emailVerified) {
      await sendEmailVerification(auth.currentUser);
    }
  };

  const refreshAuthStatus = async () => {
    if (auth.currentUser) {
      await auth.currentUser.reload();
      await auth.currentUser.getIdToken(true);
      await resolveUserRole(auth.currentUser);
    }
  };

  const logout = async () => {
    await signOut(auth);
    setUser(null);
    setEditorProfile(null);
    setAuthStatus('public');
  };

  const canEdit = authStatus === 'editor' || authStatus === 'admin';
  const isAdmin = authStatus === 'admin';

  return (
    <AuthContext.Provider
      value={{
        user,
        authStatus,
        editorProfile,
        canEdit,
        isAdmin,
        loginWithEmailPassword,
        loginWithGoogle,
        sendVerification,
        refreshAuthStatus,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth harus digunakan di dalam AuthProvider.');
  }
  return ctx;
}
