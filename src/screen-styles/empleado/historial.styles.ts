import { colors, fontSize, fontWeight, radius } from '@/src/theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  calendar: {
    borderRadius: 50,
    overflow: 'hidden',
    marginBottom: 12,
    elevation: 2,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    marginBottom: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
    color: colors.textSecondary,
  },
  card: {
    backgroundColor: colors.surface,
    padding: 18,
    borderRadius: radius['2xl'],
    marginBottom: 12,
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 3,
    shadowColor: colors.shadow,
    shadowOpacity: 0.06,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowRadius: 8,
  },
  fecha: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
    textTransform: 'capitalize',
  },
  hora: {
    marginTop: 5,
    fontSize: fontSize.sm,
    color: colors.textTertiary,
  },
  badge: {
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: radius.full,
  },
  badgeText: {
    color: colors.white,
    fontWeight: fontWeight.bold,
    textTransform: 'capitalize',
  },
})
