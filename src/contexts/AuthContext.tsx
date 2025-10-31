/* eslint-disable react-refresh/only-export-components -- file exports context hooks alongside provider */
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { auth, db } from '@/lib/firebase'
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User as FirebaseUser,
  createUserWithEmailAndPassword,
  UserCredential,
} from 'firebase/auth'
import { doc, getDoc, setDoc } from 'firebase/firestore'

type Role = 'client' | 'agent' | 'admin' | null

interface User {
  uid: string
  email: string | null
  displayName: string | null
  role: Role
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, displayName?: string) => Promise<UserCredential>
  logout: () => Promise<void>
  authError?: string | null
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

async function fetchUserRole(uid: string): Promise<Role> {
  try {
    const userRef = doc(db, 'users', uid)
    const userDoc = await getDoc(userRef)
    if (userDoc.exists()) {
      return (userDoc.data().role as Role) || null
    }
    return null
  } catch (e: any) {
    // Permission/network errors will be caught here. Return null to let the auth handler infer role.
    console.warn('fetchUserRole failed (continuing without Firestore):', e && e.message ? e.message : e)
    return null
  }
}

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [authError, setAuthError] = useState<string | null>(null)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (fbUser: FirebaseUser | null) => {
      setAuthError(null)
      if (fbUser) {
        try {
          let role = await fetchUserRole(fbUser.uid)

          // If no role doc exists, infer from email domain and create the user doc
          if (!role) {
            const email = fbUser.email || ''
            if (email.endsWith('@bto3e3lanat.com')) role = 'admin'
            else if (email.endsWith('@bto3e3lanat-agent.com')) role = 'agent'
            else role = 'client'

            try {
              await setDoc(doc(db, 'users', fbUser.uid), { role, displayName: fbUser.displayName || null, email: fbUser.email || null })
            } catch (e: any) {
              console.error('Failed to create user doc', e)
              setAuthError('Failed to create user document: ' + (e.message || String(e)))
            }
          }

          setUser({
            uid: fbUser.uid,
            email: fbUser.email,
            displayName: fbUser.displayName,
            role,
          })
        } catch (e: any) {
          console.error('Auth state handling failed', e)
          setAuthError('Auth handler error: ' + (e.message || String(e)))
          setUser(null)
        }
      } else {
        setUser(null)
      }
    })
    return () => unsub()
  }, [])

  const login = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password)
    // onAuthStateChanged will update user
  }

  const register = async (email: string, password: string, displayName?: string) => {
    const res = await createUserWithEmailAndPassword(auth, email, password)
    // Optionally update profile displayName here if needed (client-side)
    // onAuthStateChanged will handle creating the user doc with role
    return res
  }

  const logout = async () => {
    await signOut(auth)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, authError }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthContext

// App metadata
const appMetadata = {
  name: '',
  short_name: '',
  icons: [
    {
      src: '/android-chrome-192x192.png',
      sizes: '192x192',
      type: 'image/png'
    },
    {
      src: '/android-chrome-512x512.png',
      sizes: '512x512',
      type: 'image/png'
    }
  ],
  theme_color: '#FFFFFF',
  background_color: '#FFFFFF',
  display: 'standalone'
}
