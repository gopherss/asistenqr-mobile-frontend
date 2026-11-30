import { StyleSheet } from 'react-native'
import { colors, radius, fontSize, fontWeight } from '@/src/theme'

export const styles = StyleSheet.create({
    container: {
        position: 'relative',
        justifyContent: 'center',
        marginBottom: 4,
    },
    containerWithLeftIcon: {},
    containerWithRightIcon: {},
    input: {
        paddingVertical: 16,
        paddingHorizontal: 18,
        borderRadius: radius.lg,
        borderWidth: 1.5,
        borderColor: colors.inputBorder,
        backgroundColor: colors.inputBg,
        fontSize: 17,
        color: colors.inputText,
    },
    inputFocused: {
        borderColor: colors.primary,
        borderWidth: 2,
        backgroundColor: colors.surface,
    },
    inputError: {
        borderColor: colors.danger,
        borderWidth: 2,
    },
    inputWithLeftIcon: {
        paddingLeft: 44,
    },
    inputWithRightIcon: {
        paddingRight: 44,
    },
    inputWithBothRightIcons: {
        paddingRight: 64,
    },
    iconLeft: {
        position: 'absolute',
        left: 14,
        zIndex: 1,
    },
    iconFocused: {},
    iconRight: {
        position: 'absolute',
        right: 4,
        zIndex: 1,
        padding: 10,
    },
    iconRightShifted: {
        right: 36,
    },
    iconClear: {
        position: 'absolute',
        right: 4,
        zIndex: 1,
        padding: 10,
    },
    errorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginTop: 4,
        marginBottom: 8,
    },
    errorText: {
        fontSize: fontSize.xs,
        color: colors.danger,
        fontWeight: fontWeight.normal,
    },
})
