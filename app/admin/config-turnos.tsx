import { ButtonNative } from '@/src/components'
import { styles } from '@/src/screen-styles/admin/config-turnos.styles'
import { useShiftStore, useToastStore } from '@/src/store'
import { Ionicons } from '@expo/vector-icons'
import { LinearGradient } from 'expo-linear-gradient'
import { useEffect, useState } from 'react'
import {
    Modal,
    Pressable,
    RefreshControl,
    ScrollView,
    Text,
    View
} from 'react-native'
import { TimerPicker } from 'react-native-timer-picker'

interface Turno {
    id: string
    nombre: string
    hora_ingreso: string
    hora_tolerancia: string
    hora_salida: string
}

const ConfigTurnosScreen = () => {
    const showToast = useToastStore(s => s.showToast)
    const { turnos: storeTurnos, loadTurnos: storeLoadTurnos } = useShiftStore()
    const [loading, setLoading] = useState(false)
    const [turnos, setTurnos] = useState<Turno[]>([])
    const [refreshing, setRefreshing] = useState(false)
    const [pickerVisible, setPickerVisible] = useState<boolean>(false)
    const [currentField, setCurrentField] = useState<{
        turnoId: string
        field: keyof Turno
    } | null>(null)
    const [tempTime, setTempTime] = useState({
        hours: 7,
        minutes: 0
    })
    const [dirtyTurnos, setDirtyTurnos] = useState<Set<string>>(new Set())

    const loadTurnos = async () => {
        try {
            await storeLoadTurnos()
            const mapeados: Turno[] = useShiftStore.getState().turnos.map((t) => ({
                id: t.id,
                nombre: t.nombre,
                hora_ingreso: t.horaEntrada || '',
                hora_tolerancia: t.horaTolerancia || '',
                hora_salida: t.horaSalida || '',
            }))
            const orden = ['Mañana', 'Tarde', 'Noche']
            mapeados.sort((a, b) => orden.indexOf(a.nombre) - orden.indexOf(b.nombre))
            setTurnos(mapeados)
            setDirtyTurnos(new Set())
        } catch {
            console.error('Error cargando turnos')
        }
    }

    useEffect(() => {
        loadTurnos()
    }, [])

    const getHourRange = (turnoNombre: string) => {
        switch (turnoNombre) {
            case 'Mañana':
                return { min: 6, max: 13 }
            case 'Tarde':
                return { min: 13, max: 19 }
            case 'Noche':
                return { min: 19, max: 22 }
            default:
                return { min: 0, max: 23 }
        }
    }

    const handleTimeSelect = () => {
        if (!currentField) return

        const formattedTime = `${tempTime.hours.toString().padStart(2, '0')}:${tempTime.minutes.toString().padStart(2, '0')}:00`

        setTurnos(prev =>
            prev.map(turno =>
                turno.id === currentField.turnoId
                    ? { ...turno, [currentField.field]: formattedTime }
                    : turno
            )
        )

        setPickerVisible(false)
        setDirtyTurnos(prev => new Set(prev).add(currentField.turnoId))
    }

    const formatTimeDisplay = (time: string) => {
        if (!time || time.length < 8) return 'Seleccionar hora'
        const [hours, minutes] = time.split(':')
        const hourNum = parseInt(hours)
        const period = hourNum >= 12 ? 'PM' : 'AM'
        const displayHour = hourNum > 12 ? (hourNum - 12).toString() : hourNum === 0 ? '12' : hours
        return `${displayHour}:${minutes} ${period}`
    }

    const handleSave = async (turno: Turno) => {
        if (!turno.hora_ingreso || !turno.hora_tolerancia || !turno.hora_salida) {
            showToast('Todos los campos son requeridos', 'warning')
            return
        }

        if (turno.hora_tolerancia <= turno.hora_ingreso) {
            showToast('La tolerancia debe ser después de la entrada', 'warning')
            return
        }

        if (turno.hora_salida <= turno.hora_tolerancia) {
            showToast('La salida debe ser después de la tolerancia', 'warning')
            return
        }

        try {
            setLoading(true)
            await useShiftStore.getState().updateShift(turno.id, {
                horaEntrada: turno.hora_ingreso,
                horaTolerancia: turno.hora_tolerancia,
                horaSalida: turno.hora_salida,
            })
            showToast('Turno actualizado correctamente', 'success')
            setDirtyTurnos(prev => { const next = new Set(prev); next.delete(turno.id); return next })
            await loadTurnos()
        } catch (error: any) {
            const msg = error.response?.data?.message || 'Error al guardar'
            showToast(msg, 'error')
        } finally {
            setLoading(false)
        }
    }

    const openTimePicker = (turnoId: string, field: keyof Turno) => {
        const turno = turnos.find(t => t.id === turnoId)
        if (!turno) return

        // Parsear la hora actual para el picker
        const currentTime = turno[field]
        if (currentTime && currentTime.includes(':')) {
            const [hours, minutes] = currentTime.split(':')
            setTempTime({
                hours: parseInt(hours),
                minutes: parseInt(minutes)
            })
        } else {
            // Hora por defecto según el turno
            const range = getHourRange(turno.nombre)
            setTempTime({
                hours: range.min,
                minutes: 0
            })
        }

        setCurrentField({ turnoId, field })
        setPickerVisible(true)
    }

    const getCurrentPickerTurno = () => {
        if (!currentField) return 'Mañana'
        const turno = turnos.find(t => t.id === currentField.turnoId)
        return turno ? turno.nombre : 'Mañana'
    }

    return (
        <>
            <ScrollView
                style={styles.container}
                contentContainerStyle={{ paddingBottom: 30 }}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={async () => {
                            setRefreshing(true)
                            await loadTurnos()
                            setRefreshing(false)
                        }}
                    />
                }
            >
                {turnos.map(turno => (
                    <View key={turno.id} style={styles.card}>
                        <Text style={styles.turno}>
                            Turno {turno.nombre}
                        </Text>

                        {/* Campo: Hora de entrada */}
                        <Text style={styles.label}>
                            Hora de entrada
                        </Text>
                        <Pressable
                            style={styles.timeSelector}
                            onPress={() => openTimePicker(turno.id, 'hora_ingreso')}
                        >
                            <Text style={[
                                styles.timeText,
                                !turno.hora_ingreso && styles.placeholderText
                            ]}>
                                {turno.hora_ingreso ? formatTimeDisplay(turno.hora_ingreso) : 'Seleccionar hora'}
                            </Text>
                            <Ionicons name='time-outline' size={22} color='#08ac52' />
                        </Pressable>

                        {/* Campo: Hora de tolerancia */}
                        <Text style={styles.label}>
                            Hora de tolerancia
                        </Text>
                        <Pressable
                            style={styles.timeSelector}
                            onPress={() => openTimePicker(turno.id, 'hora_tolerancia')}
                        >
                            <Text style={[
                                styles.timeText,
                                !turno.hora_tolerancia && styles.placeholderText
                            ]}>
                                {turno.hora_tolerancia ? formatTimeDisplay(turno.hora_tolerancia) : 'Seleccionar hora'}
                            </Text>
                            <Ionicons name='time-outline' size={22} color='#08ac52' />
                        </Pressable>

                        {/* Campo: Hora de salida */}
                        <Text style={styles.label}>
                            Hora de salida
                        </Text>
                        <Pressable
                            style={styles.timeSelector}
                            onPress={() => openTimePicker(turno.id, 'hora_salida')}
                        >
                            <Text style={[
                                styles.timeText,
                                !turno.hora_salida && styles.placeholderText
                            ]}>
                                {turno.hora_salida ? formatTimeDisplay(turno.hora_salida) : 'Seleccionar hora'}
                            </Text>
                            <Ionicons name='time-outline' size={22} color='#08ac52' />
                        </Pressable>

                        {dirtyTurnos.has(turno.id) && (
                            <ButtonNative
                                title="Guardar cambios"
                                color="#2563eb"
                                loading={loading}
                                onPress={() => handleSave(turno)}
                            />
                        )}
                    </View>
                ))}
            </ScrollView>

            {/* Modal con el TimerPicker */}
            <Modal
                visible={pickerVisible}
                transparent
                animationType="slide"
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.pickerContainer}>
                        {/* Header del modal */}
                        <View style={styles.pickerHeader}>
                            <Pressable onPress={() => setPickerVisible(false)}>
                                <Text style={styles.cancelButton}>Cancelar</Text>
                            </Pressable>
                            <Text style={styles.pickerTitle}>
                                Turno {getCurrentPickerTurno()}
                            </Text>
                            <Pressable onPress={handleTimeSelect}>
                                <Text style={styles.doneButton}>Listo</Text>
                            </Pressable>
                        </View>

                        {/* TimerPicker simplificado */}
                        <View style={styles.pickerContent}>
                            <TimerPicker
                                padWithNItems={2}
                                hourLabel="horas"
                                minuteLabel="min"
                                hideSeconds={true}
                                minuteInterval={5}
                                hourLimit={getHourRange(getCurrentPickerTurno())}
                                onDurationChange={(duration) => {
                                    setTempTime({
                                        hours: duration.hours,
                                        minutes: duration.minutes
                                    })
                                }}
                                initialValue={{
                                    hours: tempTime.hours,
                                    minutes: tempTime.minutes,
                                    seconds: 0
                                }}
                                LinearGradient={LinearGradient}
                                styles={{
                                    theme: 'light',
                                    backgroundColor: '#FFFFFF',
                                    pickerItem: {
                                        fontSize: 22,
                                        fontWeight: '500'
                                    },
                                    pickerLabel: {
                                        fontSize: 16,
                                        fontWeight: '600',
                                        color: '#8E8E93'
                                    },
                                    pickerContainer: {
                                        marginHorizontal: 20
                                    },
                                    pickerLabelContainer: {
                                        width: 60
                                    }
                                }}
                            />
                        </View>
                    </View>
                </View>
            </Modal>
        </>
    )
}



export default ConfigTurnosScreen
