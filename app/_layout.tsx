import { Toast } from '@/src/components';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

const RootLayout = () => {
  return (
    <>
      <Stack screenOptions={{ headerShown: false }} />
      <Toast />
      <StatusBar style="auto" />
    </>
  );
}

export default RootLayout;
