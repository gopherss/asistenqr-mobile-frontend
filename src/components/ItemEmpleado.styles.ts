import { StyleSheet } from 'react-native'
import { colors, radius, fontSize, fontWeight } from '@/src/theme'

export const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.surface,
        padding: 16,
        borderRadius: radius.xl,
        marginHorizontal: 16,
        marginBottom: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        elevation: 2,
        shadowColor: colors.shadow,
        shadowOpacity: 0.05,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4
    },
    cardInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1
    },
    avatarSmall: {
        width: 40,
        height: 40,
        borderRadius: radius.full,
        backgroundColor: colors.gray100,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12
    },
    cardText: {
        flex: 1
    },
    name: {
        fontWeight: fontWeight.bold,
        fontSize: fontSize.base,
        color: colors.textPrimary
    },
    email: {
        color: colors.textMuted,
        marginTop: 2,
        fontSize: fontSize.xs
    },
    infoRow: {
        flexDirection: 'row',
        gap: 8,
        marginTop: 4,
        flexWrap: 'wrap'
    },
    infoBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.gray100,
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: radius.sm,
        gap: 4
    },
    infoBadgeText: {
        fontSize: 11,
        color: colors.textMuted,
        fontWeight: fontWeight.normal
    },
    turnoBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 6,
        gap: 4
    },
    turnoBadgeText: {
        fontSize: 12,
        fontWeight: fontWeight.semibold
    },
    estadoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4
    },
    estadoDot: {
        width: 8,
        height: 8,
        borderRadius: radius.full,
        marginRight: 6
    },
    estadoText: {
        fontSize: 12,
        fontWeight: fontWeight.semibold
    },
    cardActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4
    },
    editButton: {
        padding: 4,
    },
})
