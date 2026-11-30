import api from './api';
import {
  ChatContacto,
  ChatConversacion,
  ChatMensaje,
} from '@/src/types/user';

export const getChatContactos = () =>
  api.get<ChatContacto[]>('/chat/contactos').then((response) => response.data);

export const getChatConversaciones = () =>
  api
    .get<ChatConversacion[]>('/chat/conversaciones')
    .then((response) => response.data);

export const getChatMensajes = (contactoId: string) =>
  api
    .get<ChatMensaje[]>(`/chat/mensajes?contactoId=${encodeURIComponent(contactoId)}`)
    .then((response) => response.data);

export const marcarChatLeido = (contactoId: string) =>
  api.patch('/chat/mensajes/leido', { contactoId });

export const enviarChatMensaje = (receptorIds: string[], cuerpo: string) =>
  api.post('/chat/mensajes', { receptorIds, cuerpo });
