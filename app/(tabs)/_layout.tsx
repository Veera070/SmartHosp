import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, animation: 'fade' }}>
        <Stack.Screen name="SignIn" /> 
        <Stack.Screen name="SignUp" />
        <Stack.Screen name="home" />
        <Stack.Screen name ="details"/>
        <Stack.Screen name ="Queue"/>
      </Stack>
    </>
  );
}