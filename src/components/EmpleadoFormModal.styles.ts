import { StyleSheet } from 'react-native'
import { colors, radius, spacing, fontSize, fontWeight } from '@/src/theme'

export const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: colors.overlay,
        justifyContent: 'flex-end'
    },
    modalContent: {
        backgroundColor: colors.surface,
        borderTopLeftRadius: radius.xl,
        borderTopRightRadius: radius.xl,
        padding: spacing.xl,
        maxHeight: '90%'
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.xl
    },
    modalTitle: {
        fontSize: fontSize.xl,
        fontWeight: fontWeight.bold,
        color: colors.textPrimary
    },
    form: {
        gap: 4
    },
    label: {
        fontSize: fontSize.sm,
        fontWeight: fontWeight.semibold,
        color: colors.textSecondary,
        marginBottom: 6,
        marginTop: 12
    },
    turnosContainer: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 8
    },
    turnoOption: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        paddingHorizontal: 8,
        borderRadius: radius.lg,
        borderWidth: 2,
        borderColor: colors.inputBorder,
        backgroundColor: colors.inputBg,
        gap: 6
    },
    turnoOptionSelected: {
        backgroundColor: colors.primary,
        borderColor: colors.primary
    },
    turnoOptionText: {
        fontSize: fontSize.sm,
        fontWeight: fontWeight.semibold,
        color: colors.textMuted
    },
    turnoOptionTextSelected: {
        color: colors.white
    }
})
