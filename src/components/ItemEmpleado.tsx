import { Empleado } from '@/src/types/user'
import { Ionicons } from '@expo/vector-icons'
import React from 'react'
import {
    Pressable,
    Switch,
    Text,
    View
} from 'react-native'
import { styles } from './ItemEmpleado.styles'

interface ItemEmpleadoProps {
    item: Empleado
    onEdit: (empleado: Empleado) => void
    onToggleEstado: (empleado: Empleado) => void
}

const ItemEmpleado = ({ item, onEdit, onToggleEstado }: ItemEmpleadoProps) => {
    const getTurnoIcon = (turnoNombre?: string) => {
        switch (turnoNombre) {
            case 'Mañana': return 'sunny-outline'
            case 'Tarde': return 'partly-sunny-outline'
            case 'Noche': return 'moon-outline'
            default: return 'time-outline'
        }
    }

    const getTurnoColor = (turnoNombre?: string) => {
        switch (turnoNombre) {
            case 'Mañana': return '#f59e0b'
            case 'Tarde': return '#f97316'
            case 'Noche': return '#6366f1'
            default: return '#6b7280'
        }
    }

    return (
        <View style={styles.card}>
            <View style={styles.cardInfo}>
                <View style={styles.avatarSmall}>
                    <Ionicons
                        name="person"
                        size={24}
                        color={item.estado ? '#2563eb' : '#9ca3af'}
                    />
                </View>
                <View style={styles.cardText}>
                    <Text style={styles.name}>{item.nombre} {item.apellido}</Text>
                    <Text style={styles.email}>{item.email}</Text>

                    {item.turnos && (
                        <View style={styles.turnoBadge}>
                            <Ionicons 
                                name={getTurnoIcon(item.turnos.nombre)} 
                                size={14} 
                                color={getTurnoColor(item.turnos.nombre)} 
                            />
                            <Text style={[
                                styles.turnoBadgeText,
                                { color: getTurnoColor(item.turnos.nombre) }
                            ]}>
                                Turno {item.turnos.nombre}
                            </Text>
                        </View>
                    )}

                    <View style={styles.estadoContainer}>
                        <View style={[
                            styles.estadoDot,
                            { backgroundColor: item.estado ? '#16a34a' : '#dc2626' }
                        ]} />
                        <Text style={[
                            styles.estadoText,
                            { color: item.estado ? '#16a34a' : '#dc2626' }
                        ]}>
                            {item.estado ? 'Activo' : 'Inactivo'}
                        </Text>
                    </View>
                </View>
            </View>

            <View style={styles.cardActions}>
                <Pressable
                    style={styles.editButton}
                    onPress={() => onEdit(item)}
                >
                    <Ionicons name="create-outline" size={20} color="#9ca3af" />
                </Pressable>
                <Switch
                    value={item.estado}
                    onValueChange={() => onToggleEstado(item)}
                    trackColor={{ false: '#e5e7eb', true: '#bbf7d0' }}
                    thumbColor={item.estado ? '#16a34a' : '#9ca3af'}
                />
            </View>
        </View>
    )
}

export default ItemEmpleado
