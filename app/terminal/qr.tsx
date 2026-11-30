import { styles } from '@/src/screen-styles/terminal/qr.styles'
import api from '@/src/services/api'
import { useAuthStore } from '@/src/store'
import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Animated, Platform, Pressable, Text, View } from 'react-native'
import QRCode from 'react-native-qrcode-svg'

const QRTerminalScreen = () => {
  const logout = useAuthStore(s => s.logout)

  const [token, setToken] = useState('')
  const [countdown, setCountdown] = useState(15)
  const [spinAnim] = useState(() => new Animated.Value(0))
  const spinRef = useRef<Animated.CompositeAnimation | null>(null)

  const handleLogout = async () => {
    await logout()
    router.replace('/' as any)
  }

  const startSpin = useCallback(() => {
    spinAnim.setValue(0)
    spinRef.current = Animated.loop(
      Animated.timing(spinAnim, {
        toValue: 1,
        duration: 3000,
        useNativeDriver: Platform.OS !== 'web',
      }),
    )
    spinRef.current.start()
  }, [spinAnim])

  useEffect(() => {
    return () => {
      spinRef.current?.stop()
    }
  }, [])

  const createQR = useCallback(async () => {
    try {
      const { data } = await api.post('/qr-tokens/generate')
      setToken(data.token)
      setCountdown(data.expiresIn + 5)
      startSpin()
    } catch {
      console.error('Error generando QR')
    }
  }, [startSpin])

  useEffect(() => {
    void Promise.resolve().then(createQR)

    const intervalQR = setInterval(() => {
      void Promise.resolve().then(createQR)
    }, 20000)

    const intervalCountdown = setInterval(() => {
      setCountdown(prev => (prev > 0 ? prev - 1 : 0))
    }, 1000)

    return () => {
      clearInterval(intervalQR)
      clearInterval(intervalCountdown)
    }
  }, [createQR])

  const spin = useMemo(
    () =>
      spinAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
      }),
    [spinAnim]
  )

  const ringColor = countdown > 10 ? '#16a34a' : countdown > 5 ? '#f59e0b' : '#dc2626'
  const bgColor = countdown > 10 ? '#dcfce7' : countdown > 5 ? '#fef3c7' : '#fef2f2'

  return (
    <View style={styles.container}>
      <Pressable style={styles.logoutButton} onPress={handleLogout} hitSlop={12}>
        <Ionicons name="log-out-outline" size={20} color="#ff3e3e" />
      </Pressable>
      {token ? (
        <View style={styles.qrWrapper}>
          <QRCode value={token} size={250} />
        </View>
      ) : null}

      <View style={styles.countdownContainer}>
        <View style={styles.countdownRingWrapper}>
          <Animated.View
            style={[
              styles.countdownRing,
              { borderColor: ringColor, transform: [{ rotate: spin }] },
            ]}
          />
          <View
            style={[
              styles.countdownInner,
              { backgroundColor: bgColor },
            ]}
          >
            <Text style={[styles.countdownNumber, { color: ringColor }]}>
              {countdown}
            </Text>
          </View>
        </View>
        <Text style={styles.countdownLabel}>Nuevo código QR en</Text>
      </View>
    </View>
  )
}

export default QRTerminalScreen
