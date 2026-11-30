import { router } from 'expo-router'
import { useEffect } from 'react'
import { ActivityIndicator, View } from 'react-native'
import useAuthStore from '../src/store/authStore'

const Index = () => {
  const { user, loading, loadSession } = useAuthStore()

  useEffect(() => {
    loadSession()
  }, [])

  useEffect(() => {
    if (loading) return

    if (!user) {
      router.replace('/login' as any)
      return
    }

    if (user.rol === 'admin') {
      router.replace('/admin/dashboard' as any)
      return
    }

    if (user.rol === 'empleado') {
      router.replace('/empleado/historial' as any)
      return
    }

    if (user.rol === 'superadmin') {
      router.replace('/superadmin/empresas' as any)
      return
    }

    router.replace('/terminal/qr' as any)
  }, [user, loading])

  return (
    <View style={{ flex:1, justifyContent:'center', alignItems:'center' }}>
      <ActivityIndicator size="large" />
    </View>
  )
}

export default Index
