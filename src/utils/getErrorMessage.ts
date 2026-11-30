import { AxiosError } from 'axios'

export const getErrorMessage = (error: unknown, fallback = 'Error inesperado'): string => {
  if (error instanceof AxiosError) {
    return error.response?.data?.message || error.response?.data || fallback
  }

  if (error instanceof Error) {
    return error.message
  }

  return fallback
}
