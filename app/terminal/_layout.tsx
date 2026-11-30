import { Stack } from 'expo-router';

const Layout = () => {
  return (
    <Stack>
      <Stack.Screen
        name="qr"
        options={{
          title: 'Terminal QR',
          headerShown: true
        }}
      />
    </Stack>
  )
}

export default Layout;
