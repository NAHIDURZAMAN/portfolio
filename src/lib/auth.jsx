import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { supabase } from './supabase'

const AuthContext = createContext(null)

// The UI only reflects what the database allows: is_admin() is enforced again
// by row level security on every write.
export function AuthProvider({ children }) {
  const [state, setState] = useState({ loading: !!supabase, user: null, isAdmin: false })

  useEffect(() => {
    if (!supabase) return
    let active = true
    const resolve = async (session) => {
      let isAdmin = false
      if (session) {
        const { data } = await supabase.rpc('is_admin')
        isAdmin = data === true
      }
      if (active) setState({ loading: false, user: session?.user ?? null, isAdmin })
    }
    supabase.auth.getSession().then(({ data }) => resolve(data.session))
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      // Deferred: calling Supabase inside this callback can deadlock the client.
      setTimeout(() => resolve(session), 0)
    })
    return () => { active = false; data.subscription.unsubscribe() }
  }, [])

  const login = useCallback(async (email, password) => {
    if (!supabase) throw new Error('Supabase is not configured')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
  }, [])
  const logout = useCallback(() => supabase?.auth.signOut(), [])

  return <AuthContext.Provider value={{ ...state, login, logout }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
