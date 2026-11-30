import { ButtonNative } from '@/src/components'
import { useAuthStore } from '@/src/store'
import { Ionicons } from '@expo/vector-icons'
import { router, usePathname } from 'expo-router'
import { Drawer } from 'expo-router/drawer'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

const AdminLayout = () => {
  const { user, logout } = useAuthStore()
  const pathname = usePathname()

  const handleLogout = async () => {
    await logout()
    router.replace('/login' as any)
  }

  const menuItems = [
    {
      icon: 'stats-chart',
      label: 'Dashboard',
      route: '/admin/dashboard',
      activeColor: '#2563eb',
      activeBgColor: '#e8f0fe'
    },
    {
      icon: 'person-add',
      label: 'Empleados',
      route: '/admin/nuevo-empleado',
      activeColor: '#d97706',
      activeBgColor: '#dcfce7'
    },
    {
      icon: 'timer',
      label: 'Configuración turnos',
      route: '/admin/config-turnos',
      activeColor: '#7c3aed',
      activeBgColor: '#ede9fe'
    },
    {
      icon: 'calendar',
      label: 'Consulta de Asistencia',
      route: '/admin/consulta-asistencias',
      activeColor: '#0891b2',
      activeBgColor: '#cffafe'
    },
    {
      icon: 'chatbubbles-outline',
      label: 'Chat',
      route: '/admin/chat',
      activeColor: '#1e3a8a',
      activeBgColor: '#e8f0fe'
    }
  ]

  // Función para obtener el título actual basado en la ruta
  const getCurrentTitle = () => {
    const currentItem = menuItems.find(item => item.route === pathname)
    return currentItem ? currentItem.label : 'Dashboard'
  }

  const DrawerItem = ({ 
    icon, 
    activeColor, 
    activeBgColor, 
    label, 
    route,
    isActive 
  }: { 
    icon: string
    activeColor: string
    activeBgColor: string
    label: string
    route: string
    isActive: boolean 
  }) => (
    <TouchableOpacity
      style={[
        styles.drawerItem, 
        isActive && { 
          backgroundColor: activeBgColor,
          borderLeftWidth: 4,
          borderLeftColor: activeColor
        }
      ]}
      onPress={() => router.push(route as any)}
    >
      <Ionicons 
        name={icon as any} 
        color={isActive ? activeColor : '#6b7280'} 
        size={22} 
        style={styles.drawerIcon} 
      />
      <Text style={[
        styles.drawerLabel, 
        { 
          color: isActive ? activeColor : '#374151',
          fontWeight: isActive ? '700' : '500'
        }
      ]}>
        {label}
      </Text>
    </TouchableOpacity>
  )

  return (
    <Drawer
      screenOptions={{
        headerStyle: { backgroundColor: '#2563eb' },
        headerTintColor: '#fff',
        drawerActiveTintColor: '#2563eb',
        headerTitle: getCurrentTitle(), // Esto cambia el título dinámicamente
      }}
      drawerContent={() => (
        <View style={styles.container}>
          {/* Header con datos del usuario */}
          <View style={styles.userSection}>
            <View style={styles.avatarContainer}>
              <Ionicons name="person-circle" size={60} color="#2563eb" />
            </View>
            <Text style={styles.userName}>{user?.nombre} {user?.apellido}</Text>
            <Text style={styles.userEmail}>{user?.email}</Text>
            <View style={styles.roleBadge}>
              <Text style={styles.roleText}>Administrador</Text>
            </View>
          </View>

          {/* Título de navegación */}
          <View style={styles.navSection}>
            <Text style={styles.navTitle}>MENÚ PRINCIPAL</Text>
            
            {/* Items del menú */}
            {menuItems.map((item, index) => (
              <DrawerItem
                key={index}
                icon={item.icon}
                label={item.label}
                route={item.route}
                activeColor={item.activeColor}
                activeBgColor={item.activeBgColor}
                isActive={pathname === item.route}
              />
            ))}
          </View>

          {/* Sección de cierre de sesión */}
          <View style={styles.logoutSection}>
            <View style={styles.divider} />
            <ButtonNative
              title="Cerrar sesión"
              color="#ec4040"
              onPress={handleLogout}
            />
          </View>
        </View>
      )}
    >
      {/* Define las pantallas con títulos personalizados */}
      <Drawer.Screen
        name="dashboard"
        options={{
          drawerLabel: 'Dashboard',
          title: 'Dashboard',
        }}
      />
      <Drawer.Screen
        name="nuevo-empleado"
        options={{
          drawerLabel: 'Empleados',
          title: 'Empleados',
        }}
      />
      <Drawer.Screen
        name="config-turnos"
        options={{
          drawerLabel: 'Configuración de Turnos',
          title: 'Configuración de Turnos',
        }}
      />
      <Drawer.Screen
        name="consulta-asistencias"
        options={{
          drawerLabel: 'Consulta de Asistencia',
          title: 'Consulta de Asistencia',
        }}
      />
      <Drawer.Screen
        name="chat"
        options={{
          drawerLabel: 'Chat',
          title: 'Chat',
        }}
      />
    </Drawer>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    backgroundColor: '#fff'
  },
  userSection: {
    padding: 20,
    borderBottomWidth: 1,
    borderColor: '#f0f0f0',
    alignItems: 'center'
  },
  avatarContainer: {
    marginBottom: 12
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 4
  },
  userEmail: {
    color: '#666',
    marginTop: 2,
    fontSize: 13
  },
  roleBadge: {
    marginTop: 8,
    backgroundColor: '#e8f0fe',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12
  },
  roleText: {
    color: '#2563eb',
    fontSize: 12,
    fontWeight: '600'
  },
  navSection: {
    flex: 1,
    paddingTop: 20
  },
  navTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#9ca3af',
    marginLeft: 20,
    marginBottom: 10,
    letterSpacing: 1
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginVertical: 4,
    marginHorizontal: 10
  },
  drawerIcon: {
    marginRight: 12,
    width: 24,
    height: 24
  },
  drawerLabel: {
    fontSize: 15,
    flex: 1
  },
  divider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginBottom: 16
  },
  logoutSection: {
    padding: 20,
    paddingTop: 0
  }
})

export default AdminLayout;
