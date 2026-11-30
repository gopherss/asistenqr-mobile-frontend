import type { Empresa } from '@/src/store/empresaStore'
import api from '@/src/services/api'
import { ButtonNative, EmpresaFormModal } from '@/src/components'
import EmpresaCard from '@/src/components/EmpresaCard'
import NotFound from '@/src/components/NotFound'
import { styles } from '@/src/screen-styles/superadmin/empresas.styles'
import { useEmpresaStore, useToastStore } from '@/src/store'
import { useEffect, useState } from 'react'
import {
  Alert,
  FlatList,
  Text,
  View
} from 'react-native'

type FormMode = 'create' | 'edit'

interface EmpresaForm {
  nombre: string
  maxEmpleados: string
  adminNombre: string
  adminApellido: string
  adminEmail: string
  adminPassword: string
  terminalEmail: string
  terminalPassword: string
}

const INITIAL_FORM: EmpresaForm = {
  nombre: '',
  maxEmpleados: '',
  adminNombre: '',
  adminApellido: '',
  adminEmail: '',
  adminPassword: '',
  terminalEmail: '',
  terminalPassword: '',
}

export default function EmpresasScreen() {
  const showToast = useToastStore(s => s.showToast)
  const { empresas, loading, loadEmpresas, createEmpresa, updateEmpresa, toggleStatus } =
    useEmpresaStore()

  const [modalVisible, setModalVisible] = useState(false)
  const [formMode, setFormMode] = useState<FormMode>('create')
  const [selectedEmpresa, setSelectedEmpresa] = useState<Empresa | null>(null)
  const [form, setForm] = useState<EmpresaForm>(INITIAL_FORM)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    loadEmpresas()
  }, [])

  const resetForm = () => {
    setForm(INITIAL_FORM)
    setSelectedEmpresa(null)
  }

  const openCreateModal = () => {
    setFormMode('create')
    resetForm()
    setModalVisible(true)
  }

  const openEditModal = async (empresa: Empresa) => {
    setFormMode('edit')
    setSelectedEmpresa(empresa)

    let terminalEmail = ''
    try {
      const { data } = await api.get(`/empresas/${empresa.id}`)
      const terminal = data.perfiles?.find((p: any) => p.rol === 'TERMINAL')
      if (terminal) terminalEmail = terminal.email
    } catch {}

    setForm({
      nombre: empresa.nombre,
      maxEmpleados: String(empresa.maxEmpleados),
      adminNombre: empresa.admin?.nombre || '',
      adminApellido: empresa.admin?.apellido || '',
      adminEmail: empresa.admin?.email || '',
      adminPassword: '',
      terminalEmail,
      terminalPassword: '',
    })
    setModalVisible(true)
  }

  const handleCreate = async () => {
    try {
      setSubmitting(true)
      await createEmpresa({
        nombre: form.nombre.trim(),
        maxEmpleados: parseInt(form.maxEmpleados, 10),
        adminNombre: form.adminNombre.trim(),
        adminApellido: form.adminApellido.trim(),
        adminEmail: form.adminEmail.trim(),
        adminPassword: form.adminPassword,
        terminalEmail: form.terminalEmail.trim(),
        terminalPassword: form.terminalPassword,
      })
      showToast('Empresa creada exitosamente', 'success')
      setModalVisible(false)
      resetForm()
    } catch (error: any) {
      const msg = error.response?.data?.message || 'Error al crear empresa'
      showToast(msg, 'error')
    } finally {
      setSubmitting(false)
    }
  }

  const handleUpdate = async () => {
    if (!selectedEmpresa) return

    try {
      setSubmitting(true)
      await updateEmpresa(selectedEmpresa.id, {
        nombre: form.nombre.trim(),
        maxEmpleados: parseInt(form.maxEmpleados, 10),
        adminNombre: form.adminNombre.trim() || undefined,
        adminApellido: form.adminApellido.trim() || undefined,
        adminEmail: form.adminEmail.trim() || undefined,
        adminPassword: form.adminPassword || undefined,
        terminalEmail: form.terminalEmail.trim() || undefined,
        terminalPassword: form.terminalPassword || undefined,
      })
      showToast('Empresa actualizada exitosamente', 'success')
      setModalVisible(false)
      resetForm()
    } catch (error: any) {
      const msg = error.response?.data?.message || 'Error al actualizar empresa'
      showToast(msg, 'error')
    } finally {
      setSubmitting(false)
    }
  }

  const handleToggleStatus = async (empresa: Empresa) => {
    const nuevoEstado = !empresa.activo
    const accion = nuevoEstado ? 'activar' : 'desactivar'

    Alert.alert(
      `${nuevoEstado ? 'Activar' : 'Desactivar'} Empresa`,
      `¿Estás seguro de ${accion} a ${empresa.nombre}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Confirmar',
          style: nuevoEstado ? 'default' : 'destructive',
          onPress: async () => {
            try {
              await toggleStatus(empresa.id)
              showToast(`Empresa ${accion}da exitosamente`, 'success')
            } catch (error: any) {
              const msg = error.response?.data?.message || `Error al ${accion} empresa`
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

    const max = parseInt(form.maxEmpleados, 10)
    if (!max || max < 1) {
      showToast('El cupo máximo debe ser al menos 1', 'warning')
      return false
    }

    if (formMode === 'create') {
      if (!form.adminNombre.trim()) {
        showToast('El nombre del admin es requerido', 'warning')
        return false
      }
      if (!form.adminApellido.trim()) {
        showToast('El apellido del admin es requerido', 'warning')
        return false
      }
      if (!form.adminEmail.trim()) {
        showToast('El correo del admin es requerido', 'warning')
        return false
      }
      if (!form.adminPassword.trim()) {
        showToast('La contraseña del admin es requerida', 'warning')
        return false
      }
      if (form.adminPassword.length < 6) {
        showToast('La contraseña debe tener al menos 6 caracteres', 'warning')
        return false
      }
      if (!form.terminalEmail.trim()) {
        showToast('El correo del terminal es requerido', 'warning')
        return false
      }
      if (!form.terminalPassword.trim()) {
        showToast('La contraseña del terminal es requerida', 'warning')
        return false
      }
      if (form.terminalPassword.length < 6) {
        showToast('La contraseña del terminal debe tener al menos 6 caracteres', 'warning')
        return false
      }
    }

    return true
  }

  const handleSubmit = () => {
    if (!validateForm()) return

    if (formMode === 'create') {
      handleCreate()
    } else {
      handleUpdate()
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Empresas</Text>
          <Text style={styles.subtitle}>
            {empresas.length} empresas registradas
          </Text>
        </View>
        <ButtonNative
          title="Nueva Empresa"
          color="#16a34a"
          onPress={openCreateModal}
        />
      </View>

      <FlatList
        data={empresas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <EmpresaCard
            item={item}
            onEdit={openEditModal}
            onToggleStatus={handleToggleStatus}
          />
        )}
        contentContainerStyle={styles.listContent}
        onRefresh={loadEmpresas}
        refreshing={loading}
        ListEmptyComponent={
          !loading ? (
            <NotFound
              message="No hay empresas registradas"
              icon="business-outline"
            />
          ) : null
        }
      />

      <EmpresaFormModal
        visible={modalVisible}
        formMode={formMode}
        form={form}
        loading={submitting}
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
