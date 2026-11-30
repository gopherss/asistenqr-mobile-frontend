import { StyleSheet } from 'react-native'
import { colors, radius, fontSize, fontWeight } from '@/src/theme'

export const styles = StyleSheet.create({
  title: {
    fontSize: fontSize['4xl'],
    fontWeight: fontWeight.extrabold,
    marginBottom: 20,
    textAlign: 'center',
  },

  subtitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    marginTop: 10,
    marginBottom: 12
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between'
  },

  row: {
    backgroundColor: colors.surface,
    padding: 14,
    borderRadius: radius.xl,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  name: {
    fontWeight: fontWeight.bold,
    fontSize: fontSize.base
  },

  hour: {
    color: colors.textTertiary,
    marginTop: 3
  },

  badge: {
    color: colors.white,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: radius.full,
    fontWeight: fontWeight.bold
  }
})
