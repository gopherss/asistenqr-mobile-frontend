import { InputNative, NotFound } from '@/src/components'
import { styles } from '@/src/screen-styles/admin/consulta-asistencias.styles'
import api from '@/src/services/api'
import { colors } from '@/src/theme'
import formatHour from '@/src/utils/formatHour'
import { useCallback, useEffect, useState } from 'react'
import {
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { Calendar, DateData, LocaleConfig } from 'react-native-calendars'

LocaleConfig.locales['es'] = {
  monthNames: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'],
  monthNamesShort: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
  dayNames: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'],
  dayNamesShort: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
  today: 'Hoy',
}
LocaleConfig.defaultLocale = 'es'

interface AsistenciaItem {
  id: string
  nombres: string
  turno: string | null
  asistencia: { hora: string; estado: string } | null
}

const getBadgeColor = (asistencia: { hora: string; estado: string } | null) => {
  if (!asistencia) return colors.danger
  return asistencia.estado === 'puntual' ? colors.secondary : colors.warning
}

const getBadgeText = (asistencia: { hora: string; estado: string } | null) => {
  if (!asistencia) return 'Faltó'
  return asistencia.estado === 'puntual' ? 'Puntual' : 'Tarde'
}

const ConsultaAsistenciasScreen = () => {
  const [loading, setLoading] = useState(false)
  const [empleados, setEmpleados] = useState<AsistenciaItem[]>([])
  const [search, setSearch] = useState('')
  const [turnoFilter, setTurnoFilter] = useState<string | null>(null)
  const today = new Date().toLocaleDateString('en-CA')
  const [selectedDate, setSelectedDate] = useState<string>(today)

  const turnos = ['Mañana', 'Tarde', 'Noche']

  const loadData = useCallback(async (date: string) => {
    setLoading(true)
    try {
      const { data } = await api.get(`/attendance/by-date/${date}`)
      setEmpleados(data)
    } catch {
      setEmpleados([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadData(selectedDate)
  }, [])

  const handleDateSelect = (day: DateData) => {
    setSelectedDate(day.dateString)
    loadData(day.dateString)
  }

  const filtered = empleados.filter((d) => {
    const matchName = d.nombres.toLowerCase().includes(search.toLowerCase())
    const matchTurno = !turnoFilter || d.turno === turnoFilter
    return matchName && matchTurno
  })

  const renderItem = ({ item }: { item: AsistenciaItem }) => (
    <View style={styles.card}>
      <View style={styles.cardLeft}>
        <Text style={styles.name}>{item.nombres}</Text>
        {item.turno && (
          <Text style={styles.turnoLabel}>Turno {item.turno}</Text>
        )}
      </View>
      <View style={styles.rightCol}>
        {item.asistencia && (
          <Text style={styles.hora}>{formatHour(item.asistencia.hora)}</Text>
        )}
        <View style={[styles.badge, { backgroundColor: getBadgeColor(item.asistencia) }]}>
          <Text style={styles.badgeText}>{getBadgeText(item.asistencia)}</Text>
        </View>
      </View>
    </View>
  )

  return (
    <View style={styles.container}>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        refreshing={loading}
        onRefresh={() => loadData(selectedDate)}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.content}>
            <Calendar
              current={selectedDate}
              maxDate={today}
              onDayPress={handleDateSelect}
              markedDates={{
                [selectedDate]: {
                  selected: true,
                  selectedColor: colors.primary,
                },
              }}
              theme={{
                todayTextColor: colors.primary,
                arrowColor: colors.primary,
                textDayFontSize: 16,
                textMonthFontSize: 18,
                textDayHeaderFontSize: 15,
                textDayFontWeight: '700',
                textMonthFontWeight: '800',
                textDayHeaderFontWeight: '700',
              }}
              style={styles.calendar}
            />

            <View style={styles.searchContainer}>
              <InputNative
                placeholder="Buscar por nombre..."
                value={search}
                onChangeText={setSearch}
                leftIcon="search-outline"
                iconColor={colors.textMuted}
                rightIcon={search.length > 0 ? 'close-circle' : undefined}
                onRightIconPress={() => setSearch('')}
              />
            </View>

            <View style={styles.filtersRow}>
              <TouchableOpacity
                style={[
                  styles.filterChip,
                  !turnoFilter && styles.filterChipActive,
                ]}
                onPress={() => setTurnoFilter(null)}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    !turnoFilter && styles.filterChipTextActive,
                  ]}
                >
                  Todos
                </Text>
              </TouchableOpacity>
              {turnos.map((t) => (
                <TouchableOpacity
                  key={t}
                  style={[
                    styles.filterChip,
                    turnoFilter === t && styles.filterChipActive,
                  ]}
                  onPress={() => setTurnoFilter(turnoFilter === t ? null : t)}
                >
                  <Text
                    style={[
                      styles.filterChipText,
                      turnoFilter === t && styles.filterChipTextActive,
                    ]}
                  >
                    {t}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        }
        ListEmptyComponent={
          !loading ? (
            <NotFound
              message="No se encontraron empleados"
              icon="search-outline"
            />
          ) : null
        }
      />
    </View>
  )
}

export default ConsultaAsistenciasScreen
