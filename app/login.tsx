import { ButtonNative, InputNative } from '@/src/components'
import { styles } from '@/src/screen-styles/login.styles'
import { useAuthStore, useToastStore } from '@/src/store'
import { UserProfile } from '@/src/types/user'
import { getErrorMessage } from '@/src/utils/getErrorMessage'
import validateLogin from '@/src/utils/validateLogin'
import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'
import { useState } from 'react'
import {
    KeyboardAvoidingView,
    Platform,
    Text,
    View
} from 'react-native'

const LoginPage = () => {
    const login = useAuthStore(s => s.login)
    const showToast = useToastStore(s => s.showToast)
    const [loading, setLoading] = useState<boolean>(false)
    const [email, setEmail] = useState<string>('')
    const [password, setPassword] = useState<string>('')
    const [showPassword, setShowPassword] = useState(false)

    const handleLogin = async () => {
        const validation = validateLogin({ email, password })

        if (!validation.valid) {
            showToast(validation.message || '', 'warning')
            return
        }

        try {
            setLoading(true)
            const user: UserProfile = await login(email, password)

            if (user.rol === 'admin') {
                router.replace('/admin/dashboard' as any)
                showToast(`Bienvenido ${user.nombre} ${user.apellido}`, 'success')
                return
            }

            if (user.rol === 'empleado') {
                router.replace('/empleado/historial' as any)
                showToast(`Bienvenido ${user.nombre} ${user.apellido}`, 'success')
                return
            }

            if (user.rol === 'superadmin') {
                router.replace('/superadmin/empresas' as any)
                showToast(`Bienvenido ${user.nombre} ${user.apellido}`, 'success')
                return
            }
            router.replace('/terminal/qr' as any)

        } catch (error: any) {
            console.log('ERROR COMPLETO:', error);
            console.log('STATUS:', error.response?.status);
            console.log('DATA:', error.response?.data);
            console.log('URL:', error.config?.url);
            console.log('JSON:', JSON.stringify(
                    {
                        status: error.response?.status,
                        data: error.response?.data,
                        url: error.config?.url,
                    },
                    null,
                    2
                ));
            showToast(getErrorMessage(error), 'error')
        } finally {
            setLoading(false)
        }
    }

    // Validar formato de email para mostrar check verde
    const isEmailValid = email.includes('@') && email.includes('.')

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <View style={styles.content}>
                {/* Logo y título */}
                <View style={styles.header}>
                    <View style={styles.logoContainer}>
                        <Ionicons name="qr-code" size={60} color="#2563eb" />
                    </View>
                    <Text style={styles.title}>AsisteQR</Text>
                    
                </View>

                {/* Formulario */}
                <View style={styles.form}>
                    <Text style={styles.label}>Correo electrónico</Text>
                    <InputNative
                        placeholder="Ej: usuario@empresa.com"
                        value={email}
                        onChangeText={setEmail}
                        leftIcon="mail-outline"
                        iconColor="#6b7280"
                        rightIcon={isEmailValid ? "checkmark-circle" : undefined}
                        email
                    />

                    <Text style={styles.label}>Contraseña</Text>
                    <InputNative
                        placeholder="Ingresa tu contraseña"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry={!showPassword}
                        leftIcon="lock-closed-outline"
                        rightIcon={showPassword ? "eye-off-outline" : "eye-outline"}
                        iconColor="#6b7280"
                        onRightIconPress={() => setShowPassword(!showPassword)}
                    />

                    <ButtonNative
                        title="Iniciar Sesión"
                        color="#2563eb"
                        loading={loading}
                        onPress={handleLogin}
                    />
                </View>

                
            </View>
        </KeyboardAvoidingView>
    )
}



export default LoginPage