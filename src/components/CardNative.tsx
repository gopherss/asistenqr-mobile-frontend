import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { styles } from './CardNative.styles';

interface CardNativeProps {
    title: string;
    value: number | string;
    icon?: keyof typeof Ionicons.glyphMap;
    color?: string;
    size?: number;
    onPress?: () => void;
}

const CardNative = ({ title, value, icon, color = "#39425c", size = 40, onPress }: CardNativeProps) => (
    <Pressable
        style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
        onPress={onPress}
        disabled={!onPress}
    >
        {icon && <Ionicons name={icon} size={size} color={color} style={styles.iconTop} />}
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardValue}>{value}</Text>
    </Pressable>
)

export default CardNative;
