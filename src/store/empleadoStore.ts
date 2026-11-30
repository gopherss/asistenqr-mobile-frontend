import { create } from 'zustand'
import api from '../services/api'
import { Empleado } from '../types/user'

interface EmpleadoState {
  empleados: Empleado[]
  loading: boolean
  loadEmpleados: () => Promise<void>
  createEmpleado: (data: {
    email: string
    password: string
    nombre: string
    apellido: string
    turnoId: string
  }) => Promise<void>
  updateEmpleado: (id: string, data: {
    email?: string
    nombre: string
    apellido: string
    turnoId: string | null
  }) => Promise<void>
  toggleEstado: (id: string) => Promise<void>
  clear: () => void
}

const useEmpleadoStore = create<EmpleadoState>((set, get) => ({
  empleados: [],
  loading: false,

  clear: () => set({ empleados: [], loading: false }),

  loadEmpleados: async () => {
    set({ loading: true })
    try {
      const { data } = await api.get('/perfiles')
      const empleados: Empleado[] = data.map((item: any) => ({
        id: item.id,
        nombre: item.nombre,
        apellido: item.apellido,
        email: item.email,
        estado: item.estado,
        turno_id: item.turnoId || undefined,
        turnos: item.turno || undefined,
      }))
      set({ empleados })
    } catch {
      set({ empleados: [] })
    } finally {
      set({ loading: false })
    }
  },

  createEmpleado: async (data) => {
    await api.post('/auth/register', data)
    await get().loadEmpleados()
  },

  updateEmpleado: async (id, data) => {
    await api.patch(`/perfiles/${id}`, data)
    await get().loadEmpleados()
  },

  toggleEstado: async (id) => {
    await api.patch(`/perfiles/${id}/toggle-status`)
    await get().loadEmpleados()
  },
}))

export default useEmpleadoStore
