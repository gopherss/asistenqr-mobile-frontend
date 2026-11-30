import { colors, spacing } from '@/src/theme';
import { ChatMensaje } from '@/src/types/user';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { styles } from './ChatThread.styles';

export const useKeyboardLayout = () => {
  const { height } = useWindowDimensions();
  const alturaRef = useRef(height);
  const [inset, setInset] = useState(0);
  const [visibleHeight, setVisibleHeight] = useState<number | null>(null);

  useEffect(() => {
    alturaRef.current = height;
  }, [height]);

  useEffect(() => {
    if (Platform.OS === 'web') {
      if (typeof window === 'undefined' || !window.visualViewport) {
        return;
      }

      const viewport = window.visualViewport;
      const actualizar = () => setVisibleHeight(viewport.height);
      actualizar();
      viewport.addEventListener('resize', actualizar);
      viewport.addEventListener('scroll', actualizar);

      return () => {
        viewport.removeEventListener('resize', actualizar);
        viewport.removeEventListener('scroll', actualizar);
      };
    }

    if (Platform.OS !== 'android') {
      return;
    }

    let timer: ReturnType<typeof setTimeout> | undefined;
    const show = Keyboard.addListener('keyboardDidShow', (event) => {
      timer = setTimeout(() => {
        const redimensiono = alturaRef.current <= event.endCoordinates.screenY + 40;
        setInset(redimensiono ? 0 : event.endCoordinates.height);
      }, 120);
    });
    const hide = Keyboard.addListener('keyboardDidHide', () => {
      if (timer) {
        clearTimeout(timer);
      }
      setInset(0);
    });

    return () => {
      if (timer) {
        clearTimeout(timer);
      }
      show.remove();
      hide.remove();
    };
  }, []);

  return { inset, visibleHeight };
};

interface ChatThreadProps {
  titulo: string;
  subtitulo?: string;
  mensajes: ChatMensaje[];
  yoId: string;
  valor: string;
  onChangeText: (texto: string) => void;
  onEnviar: () => void;
  onVolver: () => void;
  enviando?: boolean;
}

const ChatThread = ({
  titulo,
  subtitulo,
  mensajes,
  yoId,
  valor,
  onChangeText,
  onEnviar,
  onVolver,
  enviando = false,
}: ChatThreadProps) => {
  const lista = useRef<FlatList<ChatMensaje>>(null);
  const insets = useSafeAreaInsets();
  const { inset, visibleHeight } = useKeyboardLayout();

  useEffect(() => {
    if (mensajes.length > 0) {
      lista.current?.scrollToEnd({ animated: true });
    }
  }, [mensajes.length]);

  const formatearHora = (fecha: string) =>
    new Date(fecha).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

  const renderItem = ({ item }: { item: ChatMensaje }) => {
    const esMio = item.emisorId === yoId;
    return (
      <View style={[styles.fila, esMio ? styles.filaMia : styles.filaOtra]}>
        <View style={[styles.burbuja, esMio ? styles.burbujaMia : styles.burbujaOtra]}>
          <Text style={[styles.texto, esMio ? styles.textoMio : styles.textoOtra]}>
            {item.cuerpo}
          </Text>
          <Text style={[styles.hora, esMio ? styles.horaMia : styles.horaOtra]}>
            {formatearHora(item.createdAt)}
            {esMio && item.leidoAt ? ' · Leído' : ''}
          </Text>
        </View>
      </View>
    );
  };

  const estiloWeb = visibleHeight !== null ? { flex: 0, height: visibleHeight } : null;

  return (
    <KeyboardAvoidingView
      style={[styles.container, estiloWeb]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={[styles.inner, { paddingBottom: inset }]}>
        <View style={styles.header}>
          <Pressable onPress={onVolver} hitSlop={8} style={styles.backButton}>
            <Ionicons name="arrow-back" size={22} color={colors.textPrimary} />
          </Pressable>
          <View style={styles.avatar}>
            <Ionicons name="person-circle" size={34} color={colors.primary} />
          </View>
          <View style={styles.headerInfo}>
            <Text style={styles.titulo}>{titulo}</Text>
            {subtitulo ? <Text style={styles.subtitulo}>{subtitulo}</Text> : null}
          </View>
        </View>

        <FlatList
          ref={lista}
          style={styles.listaFlex}
          data={mensajes}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.lista}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          onContentSizeChange={() => lista.current?.scrollToEnd({ animated: false })}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyText}>Aún no hay mensajes en esta conversación.</Text>
            </View>
          }
        />

        <View
          style={[
            styles.composer,
            { paddingBottom: Math.max(spacing.sm, insets.bottom) },
          ]}
        >
          <View style={styles.inputWrap}>
            <TextInput
              placeholder="Mensaje"
              placeholderTextColor={colors.textPlaceholder}
              value={valor}
              onChangeText={onChangeText}
              multiline
              numberOfLines={4}
              style={styles.input}
            />
          </View>
          <Pressable
            onPress={onEnviar}
            disabled={!valor.trim() || enviando}
            accessibilityRole="button"
            accessibilityLabel="Enviar mensaje"
            style={({ pressed }) => [
              styles.enviar,
              pressed && styles.enviarPressed,
              (!valor.trim() || enviando) && styles.enviarDisabled,
            ]}
          >
            {enviando ? (
              <ActivityIndicator size="small" color={colors.white} />
            ) : (
              <Ionicons name="send" size={20} color={colors.white} />
            )}
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default ChatThread;
