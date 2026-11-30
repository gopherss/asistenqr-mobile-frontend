import { useAuthStore } from '@/src/store'
import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'
import { Stack } from 'expo-router'
import { TouchableOpacity } from 'react-native'

export default function SuperAdminLayout() {
  const logout = useAuthStore((s) => s.logout)

  const handleLogout = async () => {
    await logout()
    router.replace('/login' as any)
  }

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#2563eb' },
        headerTintColor: '#fff',
      }}
    >
      <Stack.Screen
        name="empresas"
        options={{
          title: 'Super Admin',
          headerRight: () => (
            <TouchableOpacity onPress={handleLogout} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <Ionicons name="log-out-outline" size={24} color="#fff" style={{ marginRight: 4 }} />
            </TouchableOpacity>
          ),
        }}
      />
    </Stack>
  )
}
