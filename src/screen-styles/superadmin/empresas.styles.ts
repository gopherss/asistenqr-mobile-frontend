import { StyleSheet } from 'react-native'
import { colors, radius, fontSize, fontWeight, spacing } from '@/src/theme'

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f6',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    fontSize: fontSize['3xl'],
    fontWeight: fontWeight.extrabold,
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    marginTop: 2,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f2f2f6',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing['3xl'],
    backgroundColor: '#f2f2f6',
  },
  emptyText: {
    color: colors.textTertiary,
    fontSize: fontSize.base,
    marginTop: spacing.md,
    textAlign: 'center',
  },
  listContent: {
    paddingTop: spacing.md,
    paddingBottom: spacing['3xl'],
    paddingHorizontal: spacing.md,
  },
})
