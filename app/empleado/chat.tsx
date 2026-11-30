import { ChatThread, NotFound } from '@/src/components';
import { styles } from '@/src/screen-styles/chat.styles';
import {
  enviarChatMensaje,
  getChatConversaciones,
  getChatMensajes,
  marcarChatLeido,
} from '@/src/services/chat';
import { useAuthStore, useToastStore } from '@/src/store';
import { colors } from '@/src/theme';
import { ChatConversacion, ChatMensaje, ChatContacto } from '@/src/types/user';
import { getErrorMessage } from '@/src/utils/getErrorMessage';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useCallback, useEffect, useState } from 'react';
import { BackHandler, FlatList, Pressable, Text, View } from 'react-native';

const ChatEmpleadoScreen = () => {
  const { user } = useAuthStore();
  const showToast = useToastStore((state) => state.showToast);
  const [conversaciones, setConversaciones] = useState<ChatConversacion[]>([]);
  const [contactoActivo, setContactoActivo] = useState<ChatContacto | null>(null);
  const [mensajes, setMensajes] = useState<ChatMensaje[]>([]);
  const [texto, setTexto] = useState('');
  const [loading, setLoading] = useState(true);
  const [enviando, setEnviando] = useState(false);

  const cargar = useCallback(async () => {
    try {
      const data = await getChatConversaciones();
      setConversaciones(data);
    } catch (error) {
      showToast(getErrorMessage(error, 'Error al cargar el chat'), 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const recargarMensajes = useCallback(
    async (contactoId: string) => {
      try {
        const data = await getChatMensajes(contactoId);
        setMensajes(data);
        await marcarChatLeido(contactoId);
        const conversacionesRes = await getChatConversaciones();
        setConversaciones(conversacionesRes);
      } catch (error) {
        showToast(getErrorMessage(error, 'Error al cargar los mensajes'), 'error');
      }
    },
    [showToast],
  );

  useEffect(() => {
    void Promise.resolve().then(cargar);
  }, [cargar]);

  useEffect(() => {
    const timer = setInterval(() => {
      void getChatConversaciones()
        .then(setConversaciones)
        .catch(() => undefined);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!contactoActivo) {
      return;
    }
    const id = contactoActivo.id;
    const timer = setInterval(() => {
      void recargarMensajes(id);
    }, 6000);
    return () => clearInterval(timer);
  }, [contactoActivo, recargarMensajes]);

  useEffect(() => {
    if (!contactoActivo) {
      return;
    }

    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      setContactoActivo(null);
      return true;
    });

    return () => subscription.remove();
  }, [contactoActivo]);

  const abrirConversacion = async (contacto: ChatContacto) => {
    setContactoActivo(contacto);
    setMensajes([]);
    setTexto('');
    await recargarMensajes(contacto.id);
  };

  const handleEnviar = async () => {
    if (!contactoActivo || !texto.trim()) {
      return;
    }

    setEnviando(true);
    try {
      await enviarChatMensaje([contactoActivo.id], texto.trim());
      setTexto('');
      await recargarMensajes(contactoActivo.id);
    } catch (error) {
      showToast(getErrorMessage(error, 'Error al enviar el mensaje'), 'error');
    } finally {
      setEnviando(false);
    }
  };

  if (contactoActivo) {
    return (
      <ChatThread
        titulo={contactoActivo.nombres}
        subtitulo={contactoActivo.email}
        mensajes={mensajes}
        yoId={user?.id || ''}
        valor={texto}
        onChangeText={setTexto}
        onEnviar={handleEnviar}
        onVolver={() => setContactoActivo(null)}
        enviando={enviando}
      />
    );
  }

  const renderItem = ({ item }: { item: ChatConversacion }) => (
    <Pressable
      onPress={() => void abrirConversacion(item.contacto)}
      style={styles.row}
    >
      <Ionicons
        name="person-circle-outline"
        size={34}
        color={colors.primary}
        style={styles.rowIcon}
      />
      <View style={styles.rowInfo}>
        <Text style={styles.rowName}>{item.contacto.nombres}</Text>
        <Text style={styles.rowPreview} numberOfLines={1}>
          {item.ultimoMensaje
            ? `${item.ultimoMensaje.esMio ? 'Tú: ' : ''}${item.ultimoMensaje.cuerpo}`
            : 'Sin mensajes aún'}
        </Text>
      </View>
      <View style={styles.rowMeta}>
        {item.ultimoMensaje && (
          <Text style={styles.rowTime}>
            {new Date(item.ultimoMensaje.createdAt).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </Text>
        )}
        {item.noLeidos > 0 && (
          <View style={styles.unreadBadge}>
            <Text style={styles.unreadText}>{item.noLeidos}</Text>
          </View>
        )}
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={conversaciones}
        keyExtractor={(item) => item.contacto.id}
        renderItem={renderItem}
        refreshing={loading}
        onRefresh={() => void cargar()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>Chat</Text>
            <Text style={styles.subtitle}>
              Aquí puedes ver los avisos del administrador y responderlos.
            </Text>
            <Text style={styles.sectionTitle}>Conversaciones</Text>
          </View>
        }
        ListEmptyComponent={
          loading ? undefined : (
            <NotFound message="No hay administradores disponibles" icon="chatbubble-outline" />
          )
        }
      />
    </View>
  );
};

export default ChatEmpleadoScreen;
