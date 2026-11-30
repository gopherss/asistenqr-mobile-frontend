import { Ionicons } from '@expo/vector-icons'
import React, { useState } from 'react'
import { Pressable, Text, TextInput, View } from 'react-native'
import { styles } from './InputNative.styles'

interface PropsInput extends React.ComponentProps<typeof TextInput> {
    placeholder: string
    secureTextEntry?: boolean
    value: string
    onChangeText: (text: string) => void
    leftIcon?: keyof typeof Ionicons.glyphMap
    rightIcon?: keyof typeof Ionicons.glyphMap
    iconColor?: string
    iconSize?: number
    onRightIconPress?: () => void
    error?: string
    clearable?: boolean
    numeric?: boolean
    email?: boolean
}

const InputNative = ({
    leftIcon,
    rightIcon,
    iconColor = '#9AA0A6',
    iconSize = 20,
    onRightIconPress,
    style,
    error,
    clearable,
    numeric,
    email,
    ...props
}: PropsInput) => {
    const [focused, setFocused] = useState(false)
    const hasRightSideIcons = Boolean(rightIcon || clearable)

    const containerStyles = [
        styles.container,
        leftIcon && styles.containerWithLeftIcon,
        hasRightSideIcons && styles.containerWithRightIcon,
    ]

    const inputStyles = [
        styles.input,
        leftIcon && styles.inputWithLeftIcon,
        hasRightSideIcons && styles.inputWithRightIcon,
        rightIcon && clearable && styles.inputWithBothRightIcons,
        focused && styles.inputFocused,
        error && styles.inputError,
        style,
    ]

    const handleChangeText = (text: string) => {
        if (numeric) {
            text = text.replace(/[^0-9]/g, '')
        }
        props.onChangeText?.(text)
    }

    return (
        <View>
            <View style={containerStyles}>
                {leftIcon && (
                    <View style={[styles.iconLeft, focused && styles.iconFocused]}>
                        <Ionicons
                            name={leftIcon}
                            size={iconSize}
                            color={focused ? '#2563eb' : iconColor}
                        />
                    </View>
                )}

                <TextInput
                    style={inputStyles}
                    placeholderTextColor="#9AA0A6"
                    onFocus={(e) => {
                        setFocused(true)
                        props.onFocus?.(e)
                    }}
                    onBlur={(e) => {
                        setFocused(false)
                        props.onBlur?.(e)
                    }}
                    {...props}
                    keyboardType={numeric ? 'number-pad' : email ? 'email-address' : props.keyboardType}
                    autoCapitalize={props.autoCapitalize ?? (email ? 'none' : undefined)}
                    onChangeText={handleChangeText}
                />

                {rightIcon && (
                    <Pressable
                        style={[styles.iconRight, clearable && styles.iconRightShifted]}
                        onPress={onRightIconPress}
                        hitSlop={8}
                    >
                        <Ionicons
                            name={rightIcon}
                            size={iconSize}
                            color={iconColor}
                        />
                    </Pressable>
                )}

                {clearable && props.value ? (
                    <Pressable
                        style={styles.iconClear}
                        onPress={() => props.onChangeText?.('')}
                        hitSlop={8}
                    >
                        <Ionicons
                            name="close-circle"
                            size={iconSize}
                            color="#9CA3AF"
                        />
                    </Pressable>
                ) : null}
            </View>

            {error && (
                <View style={styles.errorContainer}>
                    <Ionicons name="alert-circle" size={12} color="#dc2626" />
                    <Text style={styles.errorText}>{error}</Text>
                </View>
            )}
        </View>
    )
}

export default InputNative
