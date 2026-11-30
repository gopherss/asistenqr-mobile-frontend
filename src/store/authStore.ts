import { create } from 'zustand'
import api, { getToken, removeToken, setToken, getRefreshToken, setRefreshToken, removeRefreshToken } from '../services/api'
import { UserProfile } from '../types/user'
import useEmpleadoStore from './empleadoStore'
import useShiftStore from './shiftStore'
import useEmpresaStore from './empresaStore'

function clearAllStores() {
  useEmpleadoStore.getState().clear()
  useShiftStore.getState().clear()
  useEmpresaStore.getState().clear()
}

interface AuthState {
    user: UserProfile | null
    loading: boolean
    login: (email: string, password: string) => Promise<UserProfile>
    logout: () => Promise<void>
    loadSession: () => Promise<void>
}

const useAuthStore = create<AuthState>((set) => ({
    user: null,
    loading: true,

    login: async (email, password) => {
        const { data } = await api.post('/auth/login', { email, password })

        await setToken(data.access_token)
        await setRefreshToken(data.refresh_token)

        clearAllStores()

        const user = {
            ...data.user,
            rol: data.user.rol.toLowerCase() as UserProfile['rol'],
        }
        set({ user, loading: false })

        return user
    },

    logout: async () => {
        const refreshToken = await getRefreshToken()

        try {
            await api.post('/auth/logout', { refresh_token: refreshToken })
        } catch {
            // silent - logout even if server call fails
        }

        await removeToken()
        await removeRefreshToken()
        clearAllStores()

        set({
            user: null,
            loading: false,
        })
    },

    loadSession: async () => {
        const token = await getToken()

        if (!token) {
            set({
                user: null,
                loading: false,
            })
            return
        }

        try {
            const { data } = await api.get('/auth/me')
            const user = {
                ...data,
                rol: data.rol.toLowerCase() as UserProfile['rol'],
            }
            set({
                user,
                loading: false,
            })
        } catch {
            await removeToken()
            await removeRefreshToken()
            set({
                user: null,
                loading: false,
            })
        }
    },
}));

export default useAuthStore
