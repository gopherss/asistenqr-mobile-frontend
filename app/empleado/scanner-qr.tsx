import api from '@/src/services/api'
import { useToastStore } from '@/src/store'
import { Ionicons } from '@expo/vector-icons'
import { CameraView, useCameraPermissions } from 'expo-camera'
import { router } from 'expo-router'
import { useEffect, useState } from 'react'
import {
  Pressable,
  Text,
  View,
} from 'react-native'
import { styles } from '@/src/screen-styles/empleado/scanner-qr.styles'

const ScanneQr = () => {
  const showToast = useToastStore(s => s.showToast)
  const [permission, requestPermission] = useCameraPermissions()
  const [scanned, setScanned] = useState(false)
  const [torch, setTorch] = useState(false)

  useEffect(() => {
    if (permission && !permission.granted) {
      requestPermission()
    }
  }, [permission, requestPermission])

  const handleScan = async ({ data }: any) => {
    if (scanned) return

    setScanned(true)

    try {
      const { data: result } = await api.post('/attendance/check-in', {
        qrToken: data,
      })

      showToast(
        result.mensaje,
        result.estado === 'puntual' ? 'success' : 'warning',
      )

      setTimeout(() => router.replace('/empleado/historial' as any), 800)
    } catch (error: any) {
      const msg = error.response?.data?.message || 'No se pudo registrar'

      if (msg === 'Ya registraste asistencia hoy') {
        // Intenta registrar salida
        try {
          const { data: result } = await api.post('/attendance/check-out', {
            qrToken: data,
          })
          showToast(result.mensaje, 'success')
          setTimeout(() => router.replace('/empleado/historial' as any), 800)
          return
        } catch {
          showToast(msg, 'warning')
          setTimeout(() => router.replace('/empleado/historial' as any), 800)
          return
        }
      }

      showToast(msg, 'error')
      setTimeout(() => setScanned(false), 2000)
    }
  }

  if (!permission) return <View />

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Ionicons name="camera-outline" size={60} color="#6b7280" />
        <Text style={styles.permissionText}>
          Necesitamos permiso de cámara
        </Text>
        <Pressable style={styles.permissionButton} onPress={requestPermission}>
          <Text style={styles.permissionButtonText}>Dar permiso</Text>
        </Pressable>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing="back"
        enableTorch={torch}
        barcodeScannerSettings={{
          barcodeTypes: ['qr'],
        }}
        onBarcodeScanned={scanned ? undefined : handleScan}
      />

      {/* Overlay semi-transparente con recorte central */}
      <View style={styles.overlay} pointerEvents="none">
        <View style={styles.overlayTop} />
        <View style={styles.overlayMiddle}>
          <View style={styles.overlaySide} />
          <View style={styles.scanArea}>
            <View style={[styles.corner, styles.cornerTL]} />
            <View style={[styles.corner, styles.cornerTR]} />
            <View style={[styles.corner, styles.cornerBL]} />
            <View style={[styles.corner, styles.cornerBR]} />
          </View>
          <View style={styles.overlaySide} />
        </View>
        <View style={styles.overlayBottom}>
          <Text style={styles.instructionText}>
            Coloca el QR en el centro
          </Text>
        </View>
      </View>

      {/* Botón cerrar */}
      <Pressable
        style={styles.closeButton}
        onPress={() => router.back()}
      >
        <Ionicons name="close" size={28} color="#fff" />
      </Pressable>

      {/* Botón linterna */}
      <Pressable
        style={[styles.torchButton, torch && styles.torchButtonActive]}
        onPress={() => setTorch(!torch)}
      >
        <Ionicons
          name={torch ? 'flashlight' : 'flashlight-outline'}
          size={24}
          color={torch ? '#fbbf24' : '#fff'}
        />
      </Pressable>
    </View>
  )
}



export default ScanneQr
