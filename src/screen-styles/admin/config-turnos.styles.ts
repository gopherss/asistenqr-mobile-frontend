import { StyleSheet } from 'react-native'
import { colors, spacing, radius, fontSize, fontWeight } from '@/src/theme'

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: spacing.lg
    },
    title: {
        fontSize: fontSize['4xl'],
        fontWeight: fontWeight.extrabold,
        marginBottom: 10,
        color: colors.slate900
    },
    subtitle: {
        fontSize: fontSize.sm,
        color: colors.textTertiary,
        marginBottom: 20,
        fontStyle: 'italic'
    },
    card: {
        backgroundColor: colors.surface,
        borderRadius: radius['2xl'],
        padding: 18,
        marginBottom: 18,
        elevation: 3,
        shadowColor: colors.shadow,
        shadowOpacity: 0.05,
        shadowOffset: {
            width: 0,
            height: 3
        },
        shadowRadius: 6
    },
    turno: {
        fontSize: fontSize['2xl'],
        fontWeight: fontWeight.extrabold,
        marginBottom: spacing.lg,
        color: colors.textPrimary
    },
    label: {
        marginBottom: 6,
        marginTop: 10,
        fontWeight: fontWeight.bold,
        color: colors.textSecondary
    },
    timeSelector: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: colors.inputBg,
        padding: 14,
        borderRadius: radius.lg,
        borderWidth: 2,
        borderColor: colors.inputBorder,
        marginBottom: 8
    },
    timeText: {
        fontSize: fontSize.base,
        color: colors.inputText,
        fontWeight: fontWeight.normal
    },
    placeholderText: {
        color: colors.textPlaceholder,
        fontWeight: '400'
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: colors.overlay,
        justifyContent: 'flex-end'
    },
    pickerContainer: {
        backgroundColor: colors.surface,
        borderTopLeftRadius: radius.xl,
        borderTopRightRadius: radius.xl,
        paddingBottom: 30,
        maxHeight: '50%'
    },
    pickerHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: spacing.lg,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E5E5'
    },
    pickerTitle: {
        fontSize: fontSize.lg,
        fontWeight: fontWeight.semibold,
        color: colors.black
    },
    cancelButton: {
        fontSize: fontSize.lg,
        color: '#FF3B30'
    },
    doneButton: {
        fontSize: fontSize.lg,
        fontWeight: fontWeight.semibold,
        color: '#007AFF'
    },
    pickerContent: {
        paddingVertical: 20,
        alignItems: 'center'
    }
})
