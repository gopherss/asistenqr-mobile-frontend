import { colors, fontSize, fontWeight, radius, spacing } from '@/src/theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  inner: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: {
    paddingRight: spacing.sm,
  },
  avatar: {
    marginRight: spacing.sm,
  },
  headerInfo: {
    flex: 1,
  },
  titulo: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
  },
  subtitulo: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
  listaFlex: {
    flex: 1,
  },
  lista: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    flexGrow: 1,
  },
  fila: {
    marginBottom: spacing.md,
    flexDirection: 'row',
  },
  filaMia: {
    justifyContent: 'flex-end',
  },
  filaOtra: {
    justifyContent: 'flex-start',
  },
  burbuja: {
    maxWidth: '82%',
    borderRadius: radius.xl,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  burbujaMia: {
    backgroundColor: colors.primaryDark,
    borderBottomRightRadius: radius.sm,
  },
  burbujaOtra: {
    backgroundColor: colors.surface,
    borderBottomLeftRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  texto: {
    fontSize: fontSize.base,
    lineHeight: 22,
  },
  textoMio: {
    color: colors.white,
  },
  textoOtra: {
    color: colors.textPrimary,
  },
  hora: {
    fontSize: fontSize.xs,
    marginTop: spacing.xs,
  },
  horaMia: {
    color: colors.primaryLight,
    textAlign: 'right',
  },
  horaOtra: {
    color: colors.textMuted,
  },
  composer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.chatBackground,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  inputWrap: {
    flex: 1,
    minHeight: 44,
    maxHeight: 110,
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    elevation: 1,
    shadowColor: colors.shadow,
    shadowOpacity: 0.08,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowRadius: 3,
  },
  input: {
    maxHeight: 86,
    padding: 0,
    fontSize: fontSize.base,
    color: colors.textPrimary,
    textAlignVertical: 'center',
  },
  enviar: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: colors.whatsappGreen,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOpacity: 0.18,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowRadius: 4,
  },
  enviarPressed: {
    opacity: 0.8,
  },
  enviarDisabled: {
    backgroundColor: colors.gray400,
    elevation: 0,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: spacing['4xl'],
  },
  emptyText: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    textAlign: 'center',
  },
})
