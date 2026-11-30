import { StyleSheet } from 'react-native'
import { colors, radius, fontSize, fontWeight } from '@/src/theme'

export const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 45,
    left: 18,
    right: 18,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: radius.xl,
    zIndex: 999,
    elevation: 10,
    shadowColor: colors.shadow,
    shadowOpacity: 0.18,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 5
    }
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },

  text: {
    color: colors.white,
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    flex: 1
  },

  progress: {
    height: 3,
    backgroundColor: 'rgba(255,255,255,.35)',
    borderRadius: radius.full,
    marginTop: 10
  }
})
