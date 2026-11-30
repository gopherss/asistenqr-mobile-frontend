import { Ionicons } from '@expo/vector-icons'
import React from 'react'
import {
    Modal,
    Pressable,
    ScrollView,
    Text,
    View
} from 'react-native'
import { styles } from './EmpresaFormModal.styles'
import ButtonNative from './ButtonNative'
import InputNative from './InputNative'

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

interface EmpresaFormModalProps {
    visible: boolean
    formMode: FormMode
    form: EmpresaForm
    loading: boolean
    onClose: () => void
    onSubmit: () => void
    onChangeForm: (form: EmpresaForm) => void
}

const EmpresaFormModal = ({
    visible,
    formMode,
    form,
    loading,
    onClose,
    onSubmit,
    onChangeForm,
}: EmpresaFormModalProps) => {
    const updateField = (field: keyof EmpresaForm, value: string) => {
        onChangeForm({ ...form, [field]: value })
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
                            {formMode === 'create' ? 'Crear Empresa' : 'Actualizar Empresa'}
                        </Text>
                        <Pressable onPress={onClose}>
                            <Ionicons name="close" size={24} color="#6b7280" />
                        </Pressable>
                    </View>

                    <ScrollView style={styles.form} showsVerticalScrollIndicator={false}>
                        <Text style={styles.label}>Nombre de la empresa</Text>
                        <InputNative
                            placeholder="Ej: Colegio San José"
                            value={form.nombre}
                            onChangeText={(text) => updateField('nombre', text)}
                            leftIcon="business-outline"
                            iconColor="#6b7280"
                            clearable
                        />

                        <Text style={styles.label}>Cupo máximo de empleados</Text>
                        <InputNative
                            placeholder="Ej: 50"
                            value={form.maxEmpleados}
                            onChangeText={(text) => updateField('maxEmpleados', text)}
                            leftIcon="people-outline"
                            iconColor="#6b7280"
                            clearable
                            numeric
                        />

                        {formMode === 'create' && (
                            <>
                                <View style={styles.sectionDivider} />
                                <Text style={styles.sectionTitle}>Administrador</Text>

                                <Text style={styles.label}>Nombre</Text>
                                <InputNative
                                    placeholder="Ej: Carlos"
                                    value={form.adminNombre}
                                    onChangeText={(text) => updateField('adminNombre', text)}
                                    leftIcon="person-outline"
                                    iconColor="#6b7280"
                                    clearable
                                />
                                <Text style={styles.label}>Apellido</Text>
                                <InputNative
                                    placeholder="Ej: García"
                                    value={form.adminApellido}
                                    onChangeText={(text) => updateField('adminApellido', text)}
                                    leftIcon="person-outline"
                                    iconColor="#6b7280"
                                    clearable
                                />
                                <Text style={styles.label}>Correo</Text>
                                <InputNative
                                    placeholder="Ej: admin@empresa.com"
                                    value={form.adminEmail}
                                    onChangeText={(text) => updateField('adminEmail', text)}
                                    leftIcon="mail-outline"
                                    iconColor="#6b7280"
                                    clearable
                                    email
                                />
                                <Text style={styles.label}>Contraseña</Text>
                                <InputNative
                                    placeholder="Mínimo 6 caracteres"
                                    value={form.adminPassword}
                                    onChangeText={(text) => updateField('adminPassword', text)}
                                    secureTextEntry
                                    leftIcon="lock-closed-outline"
                                    iconColor="#6b7280"
                                    clearable
                                />
                            </>
                        )}

                        {formMode === 'edit' && (
                            <>
                                <View style={styles.sectionDivider} />
                                <Text style={styles.sectionTitle}>Administrador</Text>

                                <Text style={styles.label}>Nombre</Text>
                                <InputNative
                                    placeholder="Ej: Carlos"
                                    value={form.adminNombre}
                                    onChangeText={(text) => updateField('adminNombre', text)}
                                    leftIcon="person-outline"
                                    iconColor="#6b7280"
                                    clearable
                                />
                                <Text style={styles.label}>Apellido</Text>
                                <InputNative
                                    placeholder="Ej: García"
                                    value={form.adminApellido}
                                    onChangeText={(text) => updateField('adminApellido', text)}
                                    leftIcon="person-outline"
                                    iconColor="#6b7280"
                                    clearable
                                />
                                <Text style={styles.label}>Correo</Text>
                                <InputNative
                                    placeholder="Ej: admin@empresa.com"
                                    value={form.adminEmail}
                                    onChangeText={(text) => updateField('adminEmail', text)}
                                    leftIcon="mail-outline"
                                    iconColor="#6b7280"
                                    clearable
                                    email
                                />
                                <Text style={styles.label}>Nueva contraseña (dejar vacío para mantener)</Text>
                                <InputNative
                                    placeholder="Solo si deseas cambiarla"
                                    value={form.adminPassword}
                                    onChangeText={(text) => updateField('adminPassword', text)}
                                    secureTextEntry
                                    leftIcon="lock-closed-outline"
                                    iconColor="#6b7280"
                                    clearable
                                />
                            </>
                        )}

                        <View style={styles.sectionDivider} />
                        <Text style={styles.sectionTitle}>Usuario Terminal</Text>
                        <Text style={styles.label}>Correo del terminal</Text>
                        <InputNative
                            placeholder="Ej: terminal@empresa.com"
                            value={form.terminalEmail}
                            onChangeText={(text) => updateField('terminalEmail', text)}
                            leftIcon="phone-portrait-outline"
                            iconColor="#6b7280"
                            clearable
                            email
                        />
                        {formMode === 'create' && (
                            <>
                                <Text style={styles.label}>Contraseña del terminal</Text>
                                <InputNative
                                    placeholder="Mínimo 6 caracteres"
                                    value={form.terminalPassword}
                                    onChangeText={(text) => updateField('terminalPassword', text)}
                                    secureTextEntry
                                    leftIcon="lock-closed-outline"
                                    iconColor="#6b7280"
                                    clearable
                                />
                            </>
                        )}
                        {formMode === 'edit' && (
                            <>
                                <Text style={styles.label}>Nueva contraseña (dejar vacío para mantener)</Text>
                                <InputNative
                                    placeholder="Solo si deseas cambiarla"
                                    value={form.terminalPassword}
                                    onChangeText={(text) => updateField('terminalPassword', text)}
                                    secureTextEntry
                                    leftIcon="lock-closed-outline"
                                    iconColor="#6b7280"
                                    clearable
                                />
                            </>
                        )}

                        <ButtonNative
                            title={formMode === 'create' ? 'Crear Empresa' : 'Guardar Cambios'}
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

export default EmpresaFormModal
