import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import { styles } from './NotFound.styles';

interface PropsNotFound {
  message: string;
  icon?: keyof typeof Ionicons.glyphMap;
}

const NotFound = ({ message, icon = 'alert-circle-outline' }: PropsNotFound) => {
  return (
    <View style={styles.container}>
      <Ionicons
        name={icon}
        size={78}
        color="#94a3b8"
      />
      <Text style={styles.text}>
        {message}
      </Text>
    </View>
  )
}



export default NotFound;
