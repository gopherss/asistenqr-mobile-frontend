import { getChatConversaciones } from '@/src/services/chat';
import { colors } from '@/src/theme';
import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { styles } from './ChatFab.styles';

interface ChatFabProps {
  route: string;
  scanRoute?: string;
}

const ChatFab = ({ route, scanRoute }: ChatFabProps) => {
  const [noLeidos, setNoLeidos] = useState(0);
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    const cargar = async () => {
      try {
        const conversaciones = await getChatConversaciones();
        setNoLeidos(
          conversaciones.reduce((total, conversacion) => total + conversacion.noLeidos, 0),
        );
      } catch {
        return;
      }
    };

    void Promise.resolve().then(cargar);
    const timer = setInterval(() => {
      void cargar();
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const badge = () =>
    noLeidos > 0 ? (
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{noLeidos > 99 ? '99+' : noLeidos}</Text>
      </View>
    ) : null;

  const irA = (destino: string) => {
    setAbierto(false);
    router.push(destino as any);
  };

  if (!scanRoute) {
    return (
      <Pressable
        style={({ pressed }) => [styles.fabBase, styles.fabStandalone, pressed && styles.pressed]}
        onPress={() => irA(route)}
        hitSlop={12}
        accessibilityRole="button"
        accessibilityLabel={
          noLeidos > 0 ? `Abrir chat, ${noLeidos} mensajes sin leer` : 'Abrir chat'
        }
      >
        <Ionicons name="chatbubbles" size={26} color={colors.white} />
        {badge()}
      </Pressable>
    );
  }

  return (
    <>
      {abierto && (
        <Pressable
          style={styles.backdrop}
          onPress={() => setAbierto(false)}
          accessibilityRole="button"
          accessibilityLabel="Cerrar opciones"
        />
      )}

      <View style={styles.menu}>
        {abierto && (
          <>
            <View style={styles.optionRow}>
              <Text style={styles.optionLabel}>Escanear QR</Text>
              <Pressable
                style={({ pressed }) => [styles.option, pressed && styles.pressed]}
                onPress={() => irA(scanRoute)}
                accessibilityRole="button"
                accessibilityLabel="Escanear QR"
              >
                <Ionicons name="camera-outline" size={22} color={colors.primaryDark} />
              </Pressable>
            </View>

            <View style={styles.optionRow}>
              <Text style={styles.optionLabel}>Chat</Text>
              <Pressable
                style={({ pressed }) => [
                  styles.option,
                  styles.optionChat,
                  pressed && styles.pressed,
                ]}
                onPress={() => irA(route)}
                accessibilityRole="button"
                accessibilityLabel={
                  noLeidos > 0 ? `Abrir chat, ${noLeidos} mensajes sin leer` : 'Abrir chat'
                }
              >
                <Ionicons name="chatbubbles" size={22} color={colors.white} />
                {badge()}
              </Pressable>
            </View>
          </>
        )}

        <Pressable
          style={({ pressed }) => [styles.fabBase, pressed && styles.pressed]}
          onPress={() => setAbierto((actual) => !actual)}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel={
            abierto
              ? 'Cerrar opciones'
              : noLeidos > 0
                ? `Abrir opciones, ${noLeidos} mensajes sin leer`
                : 'Abrir opciones'
          }
        >
          <Ionicons
            name={abierto ? 'close' : 'add'}
            size={26}
            color={colors.white}
          />
          {badge()}
        </Pressable>
      </View>
    </>
  );
};

export default ChatFab;
