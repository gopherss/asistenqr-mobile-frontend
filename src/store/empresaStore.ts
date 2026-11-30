import { create } from 'zustand'
import api from '../services/api'

export interface Turno {
  id: string
  nombre: string
  horaEntrada: string
  horaTolerancia: string
  horaSalida: string
  activo: boolean
}

export interface Empresa {
  id: string
  nombre: string
  activo: boolean
  maxEmpleados: number
  createdAt: string
  _count: { profiles: number }
  admin: { id: string; nombre: string; apellido: string; email: string } | null
  turnos?: Turno[]
}

interface EmpresaState {
  empresas: Empresa[]
  loading: boolean
  loadEmpresas: () => Promise<void>
  createEmpresa: (data: {
    nombre: string
    maxEmpleados: number
    adminNombre: string
    adminApellido: string
    adminEmail: string
    adminPassword: string
    terminalEmail: string
    terminalPassword: string
  }) => Promise<void>
  updateEmpresa: (id: string, data: {
    nombre?: string
    maxEmpleados?: number
    adminNombre?: string
    adminApellido?: string
    adminEmail?: string
    adminPassword?: string
    terminalEmail?: string
    terminalPassword?: string
  }) => Promise<void>
  toggleStatus: (id: string) => Promise<void>
  clear: () => void
}

const useEmpresaStore = create<EmpresaState>((set, get) => ({
  empresas: [],
  loading: false,

  clear: () => set({ empresas: [], loading: false }),

  loadEmpresas: async () => {
    set({ loading: true })
    try {
      const { data } = await api.get('/empresas')
      set({ empresas: data })
    } catch {
      set({ empresas: [] })
    } finally {
      set({ loading: false })
    }
  },

  createEmpresa: async (data) => {
    await api.post('/empresas', data)
    await get().loadEmpresas()
  },

  updateEmpresa: async (id, data) => {
    await api.patch(`/empresas/${id}`, data)
    await get().loadEmpresas()
  },

  toggleStatus: async (id) => {
    await api.patch(`/empresas/${id}/toggle-status`)
    await get().loadEmpresas()
  },
}))

export default useEmpresaStore
