import { ButtonNative, EmpleadoFormModal, ItemEmpleado, NotFound } from '@/src/components'
import { styles } from '@/src/screen-styles/admin/nuevo-empleado.styles'
import { useEmpleadoStore, useShiftStore, useToastStore } from '@/src/store'
import { Empleado } from '@/src/types/user'
import { useEffect, useState } from 'react'
import {
    Alert,
    FlatList,
    Text,
    View
} from 'react-native'

type FormMode = 'create' | 'edit'

interface EmpleadoForm {
    nombre: string
    apellido: string
    email: string
    password: string
    turno_id: string
}

const INITIAL_FORM: EmpleadoForm = {
    nombre: '',
    apellido: '',
    email: '',
    password: '',
    turno_id: ''
}

const NuevoEmpleadoScreen = () => {
    const showToast = useToastStore(s => s.showToast)
    const { empleados, loading, loadEmpleados, createEmpleado, updateEmpleado, toggleEstado } =
        useEmpleadoStore()
    const { turnos, loadTurnos } = useShiftStore()

    const [modalVisible, setModalVisible] = useState(false)
    const [formMode, setFormMode] = useState<FormMode>('create')
    const [selectedEmpleado, setSelectedEmpleado] = useState<Empleado | null>(null)
    const [form, setForm] = useState<EmpleadoForm>(INITIAL_FORM)

    useEffect(() => {
        loadEmpleados()
        loadTurnos()
    }, [])

    const resetForm = () => {
        setForm(INITIAL_FORM)
        setSelectedEmpleado(null)
    }

    const openCreateModal = () => {
        setFormMode('create')
        resetForm()
        setModalVisible(true)
    }

    const openEditModal = (empleado: Empleado) => {
        setFormMode('edit')
        setSelectedEmpleado(empleado)
        setForm({
            nombre: empleado.nombre,
            apellido: empleado.apellido,
            email: empleado.email,
            password: '',
            turno_id: empleado.turno_id || ''
        })
        setModalVisible(true)
    }

    const handleCreateEmpleado = async () => {
        try {
            await createEmpleado({
                email: form.email,
                password: form.password,
                nombre: form.nombre,
                apellido: form.apellido,
                turnoId: form.turno_id,
            })

            showToast('Empleado creado exitosamente', 'success')
            setModalVisible(false)
            resetForm()
        } catch (error: any) {
            const msg = error.response?.data?.message || 'Error al crear Empleado'
            showToast(msg, 'error')
        }
    }

    const handleUpdateEmpleado = async () => {
        if (!selectedEmpleado) return

        try {
            await updateEmpleado(selectedEmpleado.id, {
                email: form.email,
                nombre: form.nombre,
                apellido: form.apellido,
                turnoId: form.turno_id || null,
            })

            showToast('Empleado actualizado exitosamente', 'success')
            setModalVisible(false)
            resetForm()
        } catch (error: any) {
            const msg = error.response?.data?.message || 'Error al actualizar Empleado'
            showToast(msg, 'error')
        }
    }

    const handleToggleEstado = async (empleado: Empleado) => {
        const nuevoEstado = !empleado.estado
        const accion = nuevoEstado ? 'activar' : 'desactivar'

        Alert.alert(
            `${nuevoEstado ? 'Activar' : 'Desactivar'} Empleado`,
            `¿Estás seguro de ${accion} a ${empleado.nombre} ${empleado.apellido}?`,
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Confirmar',
                    style: nuevoEstado ? 'default' : 'destructive',
                    onPress: async () => {
                        try {
                            await toggleEstado(empleado.id)
                            showToast(`Empleado ${accion}do exitosamente`, 'success')
                        } catch (error: any) {
                            const msg = error.response?.data?.message || `Error al ${accion} Empleado`
                            showToast(msg, 'error')
                        }
                    }
                }
            ]
        )
    }

    const validateForm = (): boolean => {
        if (!form.nombre.trim()) {
            showToast('El nombre es requerido', 'warning')
            return false
        }

        if (!form.apellido.trim()) {
            showToast('El apellido es requerido', 'warning')
            return false
        }

        if (!form.email.trim()) {
            showToast('El email es requerido', 'warning')
            return false
        }

        if (formMode === 'create' && !form.password.trim()) {
            showToast('La contraseña es requerida', 'warning')
            return false
        }

        if (form.password.trim() && form.password.length < 6) {
            showToast('La contraseña debe tener al menos 6 caracteres', 'warning')
            return false
        }

        if (!form.turno_id) {
            showToast('Debe seleccionar un turno', 'warning')
            return false
        }

        return true
    }

    const handleSubmit = () => {
        if (!validateForm()) return

        if (formMode === 'create') {
            handleCreateEmpleado()
        } else {
            handleUpdateEmpleado()
        }
    }

    const renderItem = ({ item }: { item: Empleado }) => (
        <ItemEmpleado
            item={item}
            onEdit={openEditModal}
            onToggleEstado={handleToggleEstado}
        />
    )

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.title}>Empleados</Text>
                    <Text style={styles.subtitle}>
                        {empleados.length} Empleados registrados
                    </Text>
                </View>
                <ButtonNative
                    title="Nuevo Empleado"
                    color="#16a34a"
                    onPress={openCreateModal}
                />
            </View>

            <FlatList
                data={empleados}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                refreshing={loading}
                onRefresh={loadEmpleados}
                contentContainerStyle={{
                    paddingTop: 14,
                    paddingBottom: 20,
                    flexGrow: 1
                }}
                ListEmptyComponent={
                    !loading ? (
                        <NotFound
                            message='No hay Empleados registrados'
                            icon='people-outline'
                        />
                    ) : null
                }
            />

            <EmpleadoFormModal
                visible={modalVisible}
                formMode={formMode}
                form={form}
                turnos={turnos}
                loading={loading}
                onClose={() => {
                    setModalVisible(false)
                    resetForm()
                }}
                onSubmit={handleSubmit}
                onChangeForm={setForm}
            />
        </View>
    )
}

export default NuevoEmpleadoScreen
