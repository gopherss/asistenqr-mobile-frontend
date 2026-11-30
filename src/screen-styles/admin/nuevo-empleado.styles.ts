import { StyleSheet } from 'react-native'
import { colors, spacing, fontSize, fontWeight } from '@/src/theme'

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: spacing.lg,
        backgroundColor: colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: colors.border
    },
    title: {
        fontSize: fontSize['3xl'],
        fontWeight: fontWeight.extrabold,
        color: colors.textPrimary
    },
    subtitle: {
        fontSize: fontSize.sm,
        color: colors.textMuted,
        marginTop: 2
    }
})
