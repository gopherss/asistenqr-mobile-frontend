import { Ionicons } from '@expo/vector-icons'
import React from 'react'
import {
    Modal,
    Pressable,
    ScrollView,
    Text,
    View
} from 'react-native'
import { styles } from './EmpleadoFormModal.styles'
import ButtonNative from './ButtonNative'
import InputNative from './InputNative'

type FormMode = 'create' | 'edit'

interface Turno {
    id: string
    nombre: string
}

interface EmpleadoForm {
    nombre: string
    apellido: string
    email: string
    password: string
    turno_id: string
}

interface EmpleadoFormModalProps {
    visible: boolean
    formMode: FormMode
    form: EmpleadoForm
    turnos: Turno[]
    loading: boolean
    onClose: () => void
    onSubmit: () => void
    onChangeForm: (form: EmpleadoForm) => void
}

const EmpleadoFormModal = ({
    visible,
    formMode,
    form,
    turnos,
    loading,
    onClose,
    onSubmit,
    onChangeForm
}: EmpleadoFormModalProps) => {
    
    const updateField = (field: keyof EmpleadoForm, value: string) => {
        onChangeForm({ ...form, [field]: value })
    }

    const getTurnoNombre = (turnoId: string) => {
        const turno = turnos.find(t => t.id === turnoId)
        return turno ? turno.nombre : 'Seleccionar turno'
    }

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
        >
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>
                            {formMode === 'create' ? 'Crear Empleado' : 'Actualizar Empleado'}
                        </Text>
                        <Pressable onPress={onClose}>
                            <Ionicons name="close" size={24} color="#6b7280" />
                        </Pressable>
                    </View>

                    <ScrollView style={styles.form} showsVerticalScrollIndicator={false}>
                        <Text style={styles.label}>Nombre</Text>
                        <InputNative
                            placeholder="Ej: Juan"
                            value={form.nombre}
                            onChangeText={(text) => updateField('nombre', text)}
                            leftIcon="person-outline"
                            iconColor="#6b7280"
                            clearable
                        />

                        <Text style={styles.label}>Apellido</Text>
                        <InputNative
                            placeholder="Ej: Pérez"
                            value={form.apellido}
                            onChangeText={(text) => updateField('apellido', text)}
                            leftIcon="person-outline"
                            iconColor="#6b7280"
                            clearable
                        />

                        <Text style={styles.label}>Turno</Text>
                        <View style={styles.turnosContainer}>
                            {turnos.map((turno) => (
                                <Pressable
                                    key={turno.id}
                                    style={[
                                        styles.turnoOption,
                                        form.turno_id === turno.id && styles.turnoOptionSelected
                                    ]}
                                    onPress={() => updateField('turno_id', turno.id)}
                                >
                                    <Ionicons
                                        name={
                                            turno.nombre === 'Mañana' ? 'sunny-outline' :
                                            turno.nombre === 'Tarde' ? 'partly-sunny-outline' :
                                            'moon-outline'
                                        }
                                        size={20}
                                        color={form.turno_id === turno.id ? '#fff' : '#6b7280'}
                                    />
                                    <Text style={[
                                        styles.turnoOptionText,
                                        form.turno_id === turno.id && styles.turnoOptionTextSelected
                                    ]}>
                                        {turno.nombre}
                                    </Text>
                                </Pressable>
                            ))}
                        </View>

                        <Text style={styles.label}>Correo electrónico</Text>
                        <InputNative
                            placeholder="Ej: juan@empresa.com"
                            value={form.email}
                            onChangeText={(text) => updateField('email', text)}
                            leftIcon="mail-outline"
                            iconColor="#6b7280"
                            clearable
                            email
                        />

                        <Text style={styles.label}>
                            {formMode === 'create' ? 'Contraseña' : 'Nueva contraseña (opcional)'}
                        </Text>
                        <InputNative
                            placeholder={
                                formMode === 'create'
                                    ? 'Mínimo 6 caracteres'
                                    : 'Dejar vacío para mantener actual'
                            }
                            value={form.password}
                            onChangeText={(text) => updateField('password', text)}
                            secureTextEntry
                            leftIcon="lock-closed-outline"
                            clearable
                            iconColor="#6b7280"
                        />

                        <ButtonNative
                            title={formMode === 'create' ? 'Crear Empleado' : 'Actualizar Empleado'}
                            color={formMode === 'create' ? '#16a34a' : '#2563eb'}
                            loading={loading}
                            onPress={onSubmit}
                        />
                    </ScrollView>
                </View>
            </View>
        </Modal>
    )
}

export default EmpleadoFormModal
