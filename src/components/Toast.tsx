import { Ionicons } from '@expo/vector-icons'
import * as Haptics from 'expo-haptics'
import { useEffect, useMemo, useState } from 'react'
import {
  Animated,
  PanResponder,
  Platform,
  Text,
  View
} from 'react-native'
import { styles } from './Toast.styles'
import { useToastStore } from '../store'

const NATIVE_DRIVER = Platform.OS !== 'web'

const Toast = () => {
  const { visible, message, type, hideToast } = useToastStore()

  const [translateY] = useState(() => new Animated.Value(-120))
  const [progress] = useState(() => new Animated.Value(1))

  useEffect(() => {
    if (visible) {
      Haptics.selectionAsync()

      Animated.timing(translateY, {
        toValue: 50,
        duration: 260,
        useNativeDriver: NATIVE_DRIVER
      }).start()

      progress.setValue(1)

      Animated.timing(progress, {
        toValue: 0,
        duration: 3200,
        useNativeDriver: false
      }).start()
    } else {
      Animated.timing(translateY, {
        toValue: -120,
        duration: 220,
        useNativeDriver: NATIVE_DRIVER
      }).start()
    }
  }, [visible, translateY, progress])

  const panResponder = useMemo(
    () => PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) =>
        Math.abs(g.dy) > 10,

      onPanResponderMove: (_, g) => {
        if (g.dy < 0) {
          translateY.setValue(50 + g.dy)
        }
      },

      onPanResponderRelease: (_, g) => {
        if (g.dy < -40) {
          hideToast()
        } else {
          Animated.timing(translateY, {
            toValue: 50,
            duration: 180,
            useNativeDriver: NATIVE_DRIVER
          }).start()
        }
      }
    }),
    [hideToast, translateY]
  )

  const config = {
    success: {
      color: '#16a34a',
      icon: 'checkmark-circle'
    },
    error: {
      color: '#dc2626',
      icon: 'close-circle'
    },
    warning: {
      color: '#ea580c',
      icon: 'warning'
    },
    info: {
      color: '#2563eb',
      icon: 'information-circle'
    }
  }[type]

  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={[
        styles.container,
        {
          backgroundColor: config.color,
          transform: [{ translateY }]
        }
      ]}
    >
      <View style={styles.row}>
        <Ionicons
          name={config.icon as any}
          size={22}
          color="#fff"
        />

        <Text style={styles.text}>
          {message}
        </Text>
      </View>

      <Animated.View
        style={[
          styles.progress,
          {
            width: progress.interpolate({
              inputRange: [0, 1],
              outputRange: ['0%', '100%']
            })
          }
        ]}
      />
    </Animated.View>
  )
}



export default Toast