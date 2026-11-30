import { ButtonNative, CardNative, NotFound } from '@/src/components'
import ChatFab from '@/src/components/ChatFab'
import { styles } from '@/src/screen-styles/admin/dashboard.styles'
import api from '@/src/services/api'
import { Presente, Stats } from '@/src/types/user'
import formatHour from '@/src/utils/formatHour'
import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'
import { useEffect, useState } from 'react'
import {
  FlatList,
  Modal,
  Pressable,
  RefreshControl,
  Text,
  View,
} from 'react-native'

type ModalType = 'empleados' | 'hoy' | 'tarde' | 'faltantes'

interface EmpleadoItem {
  id: string
  nombres: string
  email: string
  turno: string | null
}

interface FaltanteItem {
  id: string
  nombres: string
  email: string
  turno: string | null
}

const MODAL_CONFIG: Record<ModalType, { title: string; color: string; icon: string }> = {
  empleados: { title: 'Empleados', color: '#1eb14a', icon: 'person' },
  hoy: { title: 'Asistieron Hoy', color: '#1b89e2', icon: 'checkmark-circle' },
  tarde: { title: 'Tardanzas', color: '#f54361', icon: 'time' },
  faltantes: { title: 'Faltantes', color: '#d45421', icon: 'close-circle' },
}

const DashboardScreen = () => {
  const [refreshing, setRefreshing] = useState(false)
  const [stats, setStats] = useState<Stats>({ empleados: 0, hoy: 0, tarde: 0, faltan: 0 })
  const [presentes, setPresentes] = useState<Presente[]>([])
  const [empleados, setEmpleados] = useState<EmpleadoItem[]>([])
  const [faltantes, setFaltantes] = useState<FaltanteItem[]>([])
  const [tardanzasList, setTardanzasList] = useState<Presente[]>([])

  const [modalVisible, setModalVisible] = useState(false)
  const [modalType, setModalType] = useState<ModalType>('empleados')
  const [modalRefreshing, setModalRefreshing] = useState(false)

  const loadDashboard = async () => {
    const { data } = await api.get('/dashboard/stats')
    setStats(data.stats)
    setPresentes(data.presentes)
    setEmpleados(data.empleados || [])
    setFaltantes(data.faltantes || [])
    setTardanzasList(data.tardanzasList || [])
  }

  const onRefresh = async () => {
    setRefreshing(true)
    await loadDashboard()
    setRefreshing(false)
  }

  const onModalRefresh = async () => {
    setModalRefreshing(true)
    await loadDashboard()
    setModalRefreshing(false)
  }

  useEffect(() => {
    void Promise.resolve().then(loadDashboard)
  }, [])

  const openModal = (type: ModalType) => {
    setModalType(type)
    setModalVisible(true)
  }

  const getModalData = () => {
    switch (modalType) {
      case 'empleados': return empleados
      case 'hoy': return presentes
      case 'tarde': return tardanzasList
      case 'faltantes': return faltantes
    }
  }

  const config = MODAL_CONFIG[modalType]

  const renderModalItem = ({ item }: { item: any }) => (
    <View style={styles.row}>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>
          {item.nombres}
        </Text>
        {item.hora && (
          <Text style={styles.hour}>
            {formatHour(item.hora)}
          </Text>
        )}
        {item.turno && !item.hora && (
          <Text style={styles.hour}>
            Turno {item.turno}
          </Text>
        )}
        {item.email && !item.hora && !item.turno && (
          <Text style={styles.hour}>
            {item.email}
          </Text>
        )}
      </View>

      {item.estado && (
        <Text
          style={[
            styles.badge,
            {
              backgroundColor:
                item.estado === 'tarde'
                  ? '#f59e00'
                  : '#16a34a'
            }
          ]}
        >
          {item.estado}
        </Text>
      )}
    </View>
  )

  return (
    <>
      <FlatList
        data={presentes}
        keyExtractor={(_, index) => index.toString()}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
          />
        }
        ListHeaderComponent={
          <>
            <View style={styles.grid}>
              <CardNative
                title="Empleados"
                value={stats.empleados}
                icon="person"
                color="#1eb14a"
                onPress={() => openModal('empleados')}
              />

              <CardNative
                title="Asistieron Hoy"
                value={stats.hoy}
                icon="checkmark-circle"
                color="#1b89e2"
                onPress={() => openModal('hoy')}
              />

              <CardNative
                title="Tardanzas"
                value={stats.tarde}
                icon="time"
                color="#f54361"
                onPress={() => openModal('tarde')}
              />

              <CardNative
                title="Faltantes"
                value={stats.faltan}
                icon="close-circle"
                color="#d45421"
                onPress={() => openModal('faltantes')}
              />
            </View>

            <ButtonNative
              title="Consulta de Asistencia"
              color="#0891b2"
              onPress={() => router.push('/admin/consulta-asistencias' as any)}
            />
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View>
              <Text style={styles.name}>
                {item.nombres}
              </Text>

              <Text style={styles.hour}>
                {formatHour(item.hora)}
              </Text>
            </View>

            <Text
              style={[
                styles.badge,
                {
                  backgroundColor:
                    item.estado === 'tarde'
                      ? '#f59e00'
                      : '#16a34a'
                }
              ]}
            >
              {item.estado}
            </Text>
          </View>
        )}
        ListEmptyComponent={
          <NotFound
            message="No hay asistencias registradas hoy"
            icon="calendar-outline"
          />
        }
        contentContainerStyle={{
          padding: 18,
          backgroundColor: '#f8fafc',
          flexGrow: 1
        }}
        showsVerticalScrollIndicator={false}
      />

      <ChatFab route="/admin/chat" />

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
      >
        <View style={modalStyles.overlay}>
          <View style={modalStyles.container}>
            <View style={modalStyles.header}>
              <View style={modalStyles.headerLeft}>
                <Ionicons
                  name={config.icon as any}
                  size={24}
                  color={config.color}
                />
                <Text style={modalStyles.title}>{config.title}</Text>
                <Text style={modalStyles.count}>({getModalData().length})</Text>
              </View>
              <Pressable
                onPress={() => setModalVisible(false)}
                hitSlop={12}
              >
                <Ionicons name="close" size={28} color="#6b7280" />
              </Pressable>
            </View>

            <FlatList
              data={getModalData()}
              keyExtractor={(item) => item.id || item.nombres}
              renderItem={renderModalItem}
              refreshControl={
                <RefreshControl
                  refreshing={modalRefreshing}
                  onRefresh={onModalRefresh}
                />
              }
              contentContainerStyle={{ padding: 16, paddingBottom: 30 }}
              ListEmptyComponent={
                <NotFound
                  message="No hay datos para mostrar"
                  icon="information-circle-outline"
                />
              }
            />
          </View>
        </View>
      </Modal>
    </>
  )
}

const modalStyles = {
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end' as const,
  },
  container: {
    backgroundColor: '#f8fafc',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '85%' as const,
  },
  header: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    padding: 18,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerLeft: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: '#111827',
  },
  count: {
    fontSize: 16,
    color: '#6b7280',
  },
}

export default DashboardScreen
