import { useAuth } from '../context/AuthContext'

export function useAuthHook() {
  const auth = useAuth()
  return auth
}
