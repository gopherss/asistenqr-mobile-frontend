export type Role = 'admin' | 'empleado' | 'terminal' | 'superadmin';

export interface UserProfile {
  readonly id: string;
  email: string;
  rol: Role;
  nombre: string;
  apellido: string;
  empresaId: string | null;
}

export interface Turno {
    readonly id: string
    nombre: string
}

export interface Empleado {
  readonly id: string
  nombre: string
  apellido: string
  email: string
  estado: boolean
  turno_id?: string;
  turnos?: Turno
}


export interface Stats {
  empleados: number
  hoy: number
  tarde: number
  faltan: number
}

export interface Presente {
  nombres: string
  hora: string
  estado: string
}

export interface ChatContacto {
  readonly id: string
  nombres: string
  email: string
  faltas: number
  faltasAnio: number
  tardanzas: number
}

export interface ChatMensaje {
  readonly id: string
  emisorId: string
  receptorId: string
  cuerpo: string
  leidoAt: string | null
  createdAt: string
}

export interface ChatConversacion {
  contacto: ChatContacto
  ultimoMensaje: {
    id: string
    cuerpo: string
    createdAt: string
    esMio: boolean
  } | null
  noLeidos: number
  fijado: boolean
}