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
import {
  ChatContacto,
  ChatConversacion,
  ChatMensaje,
} from '@/src/types/user';
import { getErrorMessage } from '@/src/utils/getErrorMessage';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useCallback, useEffect, useState } from 'react';
import { BackHandler, FlatList, Pressable, Text, View } from 'react-native';

const formatearHora = (fecha?: string) =>
  fecha
    ? new Date(fecha).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      })
    : '';

const AdminChatScreen = () => {
  const { user } = useAuthStore();
  const showToast = useToastStore((state) => state.showToast);
  const [conversaciones, setConversaciones] = useState<ChatConversacion[]>([]);
  const [contactoActivo, setContactoActivo] = useState<ChatContacto | null>(null);
  const [mensajes, setMensajes] = useState<ChatMensaje[]>([]);
  const [textoThread, setTextoThread] = useState('');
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
    setTextoThread('');
    await recargarMensajes(contacto.id);
  };

  const handleEnviarThread = async () => {
    if (!contactoActivo || !textoThread.trim()) {
      return;
    }

    setEnviando(true);
    try {
      await enviarChatMensaje([contactoActivo.id], textoThread.trim());
      setTextoThread('');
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
        valor={textoThread}
        onChangeText={setTextoThread}
        onEnviar={handleEnviarThread}
        onVolver={() => setContactoActivo(null)}
        enviando={enviando}
      />
    );
  }

  const fijadosCount = conversaciones.filter((conversacion) => conversacion.fijado).length;

  const renderItem = ({ item, index }: { item: ChatConversacion; index: number }) => (
    <View>
      {fijadosCount > 0 && index === fijadosCount && (
        <Text style={[styles.sectionTitle, styles.sectionTitleGroup]}>Conversaciones</Text>
      )}
      <Pressable
        onPress={() => void abrirConversacion(item.contacto)}
        style={[styles.row, item.fijado && styles.rowFijado]}
      >
        <Ionicons
          name="person-circle-outline"
          size={34}
          color={colors.primary}
          style={styles.rowIcon}
        />
        <View style={styles.rowInfo}>
          <View style={styles.rowNameRow}>
            <Text style={styles.rowName} numberOfLines={1}>
              {item.contacto.nombres}
            </Text>
            {item.fijado && (
              <MaterialIcons
                name="push-pin"
                size={14}
                color={colors.primaryDark}
                style={styles.pinIcon}
              />
            )}
          </View>
          <Text style={styles.rowPreview} numberOfLines={1}>
            {item.ultimoMensaje
              ? `${item.ultimoMensaje.esMio ? 'Tú: ' : ''}${item.ultimoMensaje.cuerpo}`
              : 'Sin mensajes aún'}
          </Text>
          <View style={styles.badges}>
            {item.contacto.faltasAnio > 0 && (
              <>
                <View style={[styles.badge, styles.badgeDanger]}>
                  <Text style={styles.badgeText}>
                    Faltas: {item.contacto.faltasAnio}
                  </Text>
                </View>
                {item.fijado && (
                  <View style={[styles.badge, styles.badgeMes]}>
                    <Text style={[styles.badgeText, styles.badgeMesText]}>
                      Faltas del mes: {item.contacto.faltas}
                    </Text>
                  </View>
                )}
              </>
            )}
            {item.contacto.tardanzas >= 3 && (
              <View style={[styles.badge, styles.badgeWarning]}>
                <Text style={styles.badgeText}>
                  Tardanzas: {item.contacto.tardanzas}
                </Text>
              </View>
            )}
          </View>
        </View>
        <View style={styles.rowMeta}>
          <Text style={styles.rowTime}>
            {formatearHora(item.ultimoMensaje?.createdAt)}
          </Text>
          {item.noLeidos > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadText}>{item.noLeidos}</Text>
            </View>
          )}
        </View>
      </Pressable>
    </View>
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
              Abre una conversación para responder al empleado.
            </Text>
            {fijadosCount > 0 ? (
              <Text style={styles.sectionTitle}>Fijados</Text>
            ) : (
              <Text style={styles.sectionTitle}>Conversaciones</Text>
            )}
          </View>
        }
        ListEmptyComponent={
          loading ? undefined : (
            <NotFound message="No hay conversaciones aún" icon="chatbubble-outline" />
          )
        }
      />
    </View>
  );
};

export default AdminChatScreen;
