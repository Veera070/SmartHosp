import React, { useEffect, useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  SafeAreaView, 
  KeyboardAvoidingView, 
  Platform,
  Alert 
} from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import { Link, Stack, useRouter } from 'expo-router';
import * as Location from 'expo-location';
import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';

WebBrowser.maybeCompleteAuthSession();

export default function SignInScreen() {
  const router = useRouter();

  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  const [request, response, promptAsync] = Google.useAuthRequest({
    iosClientId: 'YOUR_IOS_CLIENT_ID.apps.googleusercontent.com',
    androidClientId: 'YOUR_ANDROID_CLIENT_ID.apps.googleusercontent.com',
    webClientId: 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com',
  });

  useEffect(() => {
    if (response?.type === 'success') {
      const { authentication } = response;
      const token = authentication?.accessToken;
      
      console.log("Google Token:", token);
    
      router.replace('/(tabs)/home'); 
    }
  }, [response]);

  const handleSignIn = async (): Promise<void> => {
    
    if (!email || !password) {
      Alert.alert("Error", "Please enter both email and password.");
      return;
    }

    let { status } = await Location.requestForegroundPermissionsAsync();
    
    if (status !== 'granted') {
      Alert.alert(
        "Permission Denied", 
        "Location access is required to sign in for security purposes."
      );
      return;
    }

    try {
    
      const location: Location.LocationObject = await Location.getCurrentPositionAsync({});
      console.log("Location verified:", location.coords);
      
      router.push('/(tabs)/home'); 

    } catch (error) {
      Alert.alert("Error", "Could not verify location. Please try again.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.inner}
      >
        <Text style={styles.title}>Sign In</Text>

        <View style={styles.inputContainer}>
          <TextInput 
            style={styles.input} 
            placeholder="E-Mail" 
            placeholderTextColor="#A0A0A0" 
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={(text: string) => setEmail(text)}
          />
          <TextInput 
            style={styles.input} 
            placeholder="Password" 
            placeholderTextColor="#A0A0A0" 
            secureTextEntry 
            value={password}
            onChangeText={(text: string) => setPassword(text)}
          />
        </View>

        <TouchableOpacity style={styles.forgotContainer}>
          <Text style={styles.forgotText}>Forgot password?</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.signInButton} 
          activeOpacity={0.8}
          onPress={handleSignIn}
        >
          <Text style={styles.signInButtonText}>Sign In</Text>
        </TouchableOpacity>

        <View style={styles.dividerContainer}>
          <View style={styles.line} />
          <Text style={styles.orText}>OR</Text>
          <View style={styles.line} />
        </View>

        <TouchableOpacity 
          style={styles.googleButton} 
          activeOpacity={0.7}
          disabled={!request}
          onPress={() => promptAsync()}
        >
          <Text style={styles.googleButtonText}>Continue with </Text>
          <AntDesign name="google" size={24} color="#003DA5" />
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>New? </Text>
          <Link href="/SignUp" asChild>
            <TouchableOpacity>
              <Text style={styles.registerText}>Register</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  inner: { flex: 1, paddingHorizontal: 40, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 36, fontWeight: 'bold', marginBottom: 60, color: '#000' },
  inputContainer: { width: '100%', gap: 20 },
  input: { 
    width: '100%', 
    height: 60, 
    borderWidth: 1, 
    borderColor: '#000', 
    borderRadius: 30, 
    paddingHorizontal: 25, 
    fontSize: 16 
  },
  forgotContainer: { alignSelf: 'flex-end', marginTop: 15, marginBottom: 30 },
  forgotText: { color: '#003DA5', fontSize: 12, fontWeight: 'bold' },
  signInButton: { 
    width: '100%', 
    height: 60, 
    backgroundColor: '#003DA5', 
    borderRadius: 30, 
    justifyContent: 'center', 
    alignItems: 'center', 
    elevation: 5 
  },
  signInButtonText: { color: '#FFF', fontSize: 18, fontWeight: '600' },
  dividerContainer: { flexDirection: 'row', alignItems: 'center', marginVertical: 40, width: '100%' },
  line: { flex: 1, height: 1, backgroundColor: '#000' },
  orText: { marginHorizontal: 15, fontSize: 14, color: '#000', fontWeight: '500' },
  googleButton: { 
    width: '100%', 
    height: 60, 
    borderWidth: 1, 
    borderColor: '#000', 
    borderRadius: 30, 
    flexDirection: 'row', 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#FFF' 
  },
  googleButtonText: { fontSize: 18, color: '#000', fontWeight: '400' },
  footer: { flexDirection: 'row', marginTop: 50 },
  footerText: { fontSize: 12, color: '#333' },
  registerText: { fontSize: 12, fontWeight: 'bold', color: '#003DA5' },
});