import React from 'react'
import {
    ActivityIndicator,
    Pressable,
    Text
} from 'react-native'
import { styles } from './ButtonNative.styles'

interface PropsButton
  extends React.ComponentProps<typeof Pressable> {
  title: string
  color?: string
  loading?: boolean
}

const ButtonNative = ({
  title,
  color,
  loading = false,
  style,
  disabled,
  ...props
}: PropsButton) => {
  return (
    <Pressable
      disabled={disabled || loading}
      style={(state) => [
        styles.button,
        {
          backgroundColor: color || '#20df86',
          opacity:
            state.pressed || loading ? 0.7 : 1
        },
        typeof style === 'function'
          ? style(state)
          : style
      ]}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color="#fff" />
      ) : (
        <Text style={styles.buttonText}>
          {title}
        </Text>
      )}
    </Pressable>
  )
}



export default ButtonNative