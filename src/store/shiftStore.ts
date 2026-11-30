import { create } from 'zustand'
import api from '../services/api'

export interface Turno {
  id: string
  nombre: string
  horaEntrada: string
  horaTolerancia: string
  horaSalida: string
}

interface ShiftState {
  turnos: Turno[]
  loading: boolean
  loadTurnos: () => Promise<void>
  updateShift: (id: string, data: {
    horaEntrada: string
    horaTolerancia: string
    horaSalida: string
  }) => Promise<void>
  clear: () => void
}

const useShiftStore = create<ShiftState>((set, get) => ({
  turnos: [],
  loading: false,

  clear: () => set({ turnos: [], loading: false }),

  loadTurnos: async () => {
    set({ loading: true })
    try {
      const { data } = await api.get('/shifts')
      const mapeados: Turno[] = (data || []).map((t: any) => ({
        id: t.id,
        nombre: t.nombre,
        horaEntrada: t.horaEntrada || '',
        horaTolerancia: t.horaTolerancia || '',
        horaSalida: t.horaSalida || '',
      }))
      set({ turnos: mapeados })
    } catch {
      set({ turnos: [] })
    } finally {
      set({ loading: false })
    }
  },

  updateShift: async (id, data) => {
    await api.patch(`/shifts/${id}`, data)
    await get().loadTurnos()
  },
}))

export default useShiftStore
