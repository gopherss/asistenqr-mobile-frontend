import { StyleSheet } from 'react-native'
import { colors, spacing, radius, fontSize, fontWeight } from '@/src/theme'

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        padding: spacing['2xl']
    },
    header: {
        alignItems: 'center',
        marginBottom: spacing['4xl']
    },
    logoContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: colors.primaryLight,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: spacing.xl,
        elevation: 4,
        shadowColor: colors.primary,
        shadowOpacity: 0.2,
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 8
    },
    title: {
        fontSize: fontSize['5xl'],
        fontWeight: fontWeight.extrabold,
        color: colors.textPrimary,
        marginBottom: spacing.sm,
        letterSpacing: -0.5
    },
    form: {
        backgroundColor: colors.surface,
        borderRadius: radius['2xl'],
        padding: spacing['3xl'],
        elevation: 3,
        shadowColor: colors.shadow,
        shadowOpacity: 0.08,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 12
    },
    label: {
        fontSize: fontSize.sm,
        fontWeight: fontWeight.semibold,
        color: colors.textSecondary,
        marginBottom: spacing.sm,
        marginTop: spacing.md
    },
})
