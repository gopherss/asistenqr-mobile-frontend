import { ButtonNative, NotFound } from '@/src/components'
import ChatFab from '@/src/components/ChatFab'
import { styles } from '@/src/screen-styles/empleado/historial.styles'
import api from '@/src/services/api'
import formatHour from '@/src/utils/formatHour'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  ActivityIndicator,
  FlatList,
  Text,
  View,
} from 'react-native'

import { Calendar, LocaleConfig } from 'react-native-calendars'

LocaleConfig.locales['es'] = {
  monthNames: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'],
  monthNamesShort: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
  dayNames: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'],
  dayNamesShort: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
  today: 'Hoy',
}
LocaleConfig.defaultLocale = 'es'

interface Asistencia {
  id: string
  fecha: string
  hora: string
  horaSalida?: string
  estado: string
}

interface HistoryResponse {
  data: Asistencia[]
  cursor: string | null
}

const HistorialScreen = () => {
  const [loading, setLoading] = useState(false)
  const [loadingMore, setLoadingMore] = useState(false)
  const [selectedDate, setSelectedDate] = useState<string>('')
  const [asistencias, setAsistencias] = useState<Asistencia[]>([])
  const [cursor, setCursor] = useState<string | null>(null)
  const [missedDates, setMissedDates] = useState<string[]>([])
  const [refreshing, setRefreshing] = useState(false)
  const initialLoadDone = useRef(false)

  const PAGE_SIZE = 20

  const loadHistorial = useCallback(async () => {
    setLoading(true)

    try {
      const [hist, missed] = await Promise.all([
        api.get<HistoryResponse>('/attendance/history', {
          params: { limit: PAGE_SIZE },
        }),
        api.get<string[]>('/attendance/missed-dates'),
      ])
      setAsistencias(hist.data.data)
      setCursor(hist.data.cursor)
      setMissedDates(Array.isArray(missed.data) ? missed.data : [])
    } catch {
      setAsistencias([])
      setMissedDates([])
    } finally {
      setLoading(false)
    }
  }, [])

  const loadMore = useCallback(async () => {
    if (!cursor || loadingMore) return

    setLoadingMore(true)

    try {
      const res = await api.get<HistoryResponse>('/attendance/history', {
        params: { cursor, limit: PAGE_SIZE },
      })
      setAsistencias((prev) => [...prev, ...res.data.data])
      setCursor(res.data.cursor)
    } catch {
      // silent
    } finally {
      setLoadingMore(false)
    }
  }, [cursor, loadingMore])

  const onRefresh = useCallback(async () => {
    setRefreshing(true)
    setCursor(null)
    try {
      const [hist, missed] = await Promise.all([
        api.get<HistoryResponse>('/attendance/history', {
          params: { limit: PAGE_SIZE },
        }),
        api.get<string[]>('/attendance/missed-dates'),
      ])
      setAsistencias(hist.data.data)
      setCursor(hist.data.cursor)
      setMissedDates(Array.isArray(missed.data) ? missed.data : [])
    } catch {
      setAsistencias([])
      setMissedDates([])
    } finally {
      setRefreshing(false)
    }
  }, [])

  useEffect(() => {
    if (!initialLoadDone.current) {
      initialLoadDone.current = true
      void loadHistorial()
    }
  }, [loadHistorial])

  const markedDates = useMemo(() => {
    const marks: any = {}

    asistencias.forEach((item) => {
      marks[item.fecha] = {
        color: (item.estado || '').toLowerCase() === 'puntual' ? '#16a34a' : '#f59e0b',
      }
    })

    missedDates.forEach((date) => {
      if (!marks[date]) {
        marks[date] = {
          color: '#dc2626',
        }
      }
    })

    if (selectedDate) {
      marks[selectedDate] = {
        ...(marks[selectedDate] || {}),
        selected: true,
        selectedColor: '#2563eb',
      }
    }

    return marks
  }, [asistencias, missedDates, selectedDate])

  const filteredAsistencias = selectedDate
    ? asistencias.filter((item) => item.fecha === selectedDate)
    : asistencias

  const formatFecha = (fecha: string) => {
    const [year, month, day] = fecha.split('-').map(Number)
    const date = new Date(year, month - 1, day)
    return date.toLocaleDateString('es-PE', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  }

  const renderItem = ({ item }: { item: Asistencia }) => (
    <View style={styles.card}>
      <View>
        <Text style={styles.fecha}>{formatFecha(item.fecha)}</Text>
        <Text style={styles.hora}>
          Entrada: {formatHour(item.hora)}
          {item.horaSalida ? `  |  Salida: ${formatHour(item.horaSalida)}` : ''}
        </Text>
      </View>
      <View
        style={[
          styles.badge,
          {
            backgroundColor: (item.estado || '').toLowerCase() === 'puntual' ? '#16a34a' : '#f59e0b',
          },
        ]}
      >
        <Text style={styles.badgeText}>{item.estado}</Text>
      </View>
    </View>
  )

  const renderFooter = () => {
    if (!loadingMore) return null
    return (
      <View style={{ paddingVertical: 20 }}>
        <ActivityIndicator size="small" color="#2563eb" />
      </View>
    )
  }

  return (
    <View style={styles.screen}>
      <FlatList
      data={filteredAsistencias}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      refreshing={refreshing}
      onRefresh={onRefresh}
      onEndReached={loadMore}
      onEndReachedThreshold={0.5}
      showsVerticalScrollIndicator={false}
      ListFooterComponent={renderFooter}
      contentContainerStyle={{
        padding: 16,
        paddingBottom: 30,
        flexGrow: 1,
        backgroundColor: '#f8fafc',
      }}
      ListHeaderComponent={
        <>
          <Calendar
            markedDates={Object.keys(markedDates).reduce(
              (acc: any, date) => {
                const item = markedDates[date]

                acc[date] = {
                  customStyles: {
                    container: {
                      backgroundColor: item.selected
                        ? '#2563eb'
                        : item.color === '#16a34a'
                          ? '#22c55e'
                          : item.color === '#f59e0b'
                            ? '#f59e0b'
                            : '#fca5a5',
                      borderRadius: 12,
                      padding: 2,
                    },
                    text: {
                      color: '#fff',
                      fontWeight: 'bold',
                      fontSize: 16,
                    },
                  },
                }

                return acc
              },
              {},
            )}
            markingType="custom"
            onDayPress={(day) => setSelectedDate(day.dateString)}
            theme={{
              todayTextColor: '#2563eb',
              arrowColor: '#2563eb',
              textDayFontSize: 16,
              textMonthFontSize: 18,
              textDayHeaderFontSize: 15,
              textDayFontWeight: '700',
              textMonthFontWeight: '800',
              textDayHeaderFontWeight: '700',
            }}
            style={styles.calendar}
          />

          {/* Leyenda de colores */}
          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#16a34a' }]} />
              <Text style={styles.legendText}>Puntual</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#f59e0b' }]} />
              <Text style={styles.legendText}>Tarde</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#dc2626' }]} />
              <Text style={styles.legendText}>Faltó</Text>
            </View>
          </View>

          {selectedDate ? (
            <ButtonNative
              title="Limpiar filtro"
              color="#2563eb"
              onPress={() => setSelectedDate('')}
            />
          ) : null}
        </>
      }
      ListEmptyComponent={
        !loading ? (
          <NotFound
            message="No hay asistencias registradas"
            icon="calendar-outline"
          />
        ) : null
      }
      />
      <ChatFab route="/empleado/chat" scanRoute="/empleado/scanner-qr" />
    </View>
  )
}

export default HistorialScreen
