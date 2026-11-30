import { StyleSheet } from 'react-native'
import { colors, spacing, fontSize, fontWeight } from '@/src/theme'

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl
  },

  text: {
    marginTop: spacing.md,
    fontSize: fontSize.base,
    color: colors.textTertiary,
    textAlign: 'center',
    fontWeight: fontWeight.semibold
  }
})
