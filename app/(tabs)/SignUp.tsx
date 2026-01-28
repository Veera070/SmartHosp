import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  SafeAreaView, 
  KeyboardAvoidingView, 
  Platform,
  ScrollView,
  Alert
} from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import * as Location from 'expo-location';

export default function SignUpScreen() {
  const [isChecked, setChecked] = useState<boolean>(false);
  const router = useRouter();

  const handleContinue = async () => {
    
    if (!isChecked) {
      Alert.alert("Agreement Required", "Please read and agree to the privacy policy before continuing.");
      return;
    }

    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        "Permission Denied", 
        "The app needs location access to proceed with sign up."
      );
      return;
    }

    try {
      let location = await Location.getCurrentPositionAsync({});
      console.log("Captured Location:", location.coords);
      
      Alert.alert(
        "Success", 
        `Location captured!\nLat: ${location.coords.latitude}\nLong: ${location.coords.longitude}`
      );
      
    } catch (error) {
      Alert.alert("Error", "Could not fetch your location. Please try again.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {}
      <Stack.Screen options={{ headerShown: false }} />
      
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <Text style={styles.title}>Sign Up</Text>

          {}
          <View style={styles.inputContainer}>
            <TextInput 
              style={styles.input} 
              placeholder="Full Name" 
              placeholderTextColor="#A0A0A0" 
            />
            <TextInput 
              style={styles.input} 
              placeholder="E-Mail" 
              keyboardType="email-address" 
              placeholderTextColor="#A0A0A0" 
              autoCapitalize="none"
            />
            <TextInput 
              style={styles.input} 
              placeholder="Password" 
              secureTextEntry 
              placeholderTextColor="#A0A0A0" 
            />
          </View>

          {}
          <View style={styles.checkboxContainer}>
            <TouchableOpacity 
              style={[styles.checkbox, isChecked && styles.checkboxActive]} 
              onPress={() => setChecked(!isChecked)} 
            />
            <Text style={styles.checkboxText}>
              I have read and agree to <Text style={styles.linkText}>User agreement privacy policy</Text>
            </Text>
          </View>

          {}
          <TouchableOpacity 
            style={styles.continueButton} 
            activeOpacity={0.8}
            onPress={handleContinue}
          >
            <Text style={styles.continueButtonText} onPress={()=> router.push('/(tabs)/home')}>Continue</Text>
          </TouchableOpacity>

          {}
          <View style={styles.dividerContainer}>
            <View style={styles.line} />
            <Text style={styles.orText}>OR</Text>
            <View style={styles.line} />
          </View>

          {}
          <TouchableOpacity style={styles.googleButton} activeOpacity={0.7}>
            <Text style={styles.googleButtonText}>Continue with</Text>
            <AntDesign name="google" size={20} color="#4285F4" style={{ marginLeft: 10 }} />
          </TouchableOpacity>

          {}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Join us Before? </Text>
            <TouchableOpacity onPress={() => router.back()}>
              <Text style={styles.signInText}>Sign in</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 30,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 50,
    color: '#000',
  },
  inputContainer: {
    width: '100%',
  },
  input: {
    width: '100%',
    height: 55,
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 28,
    paddingHorizontal: 20,
    fontSize: 16,
    marginBottom: 15,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
    width: '100%',
    paddingHorizontal: 5,
  },
  checkbox: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#CCC',
    backgroundColor: '#F0F0F0',
    marginRight: 10,
  },
  checkboxActive: {
    backgroundColor: '#003DA5',
    borderColor: '#003DA5',
  },
  checkboxText: {
    fontSize: 11,
    color: '#000',
    flexShrink: 1,
  },
  linkText: {
    color: '#003DA5',
    fontWeight: 'bold',
  },
  continueButton: {
    width: '100%',
    height: 55,
    backgroundColor: '#003DA5',
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  continueButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 30,
    width: '100%',
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#000',
  },
  orText: {
    marginHorizontal: 15,
    fontSize: 14,
    color: '#000',
    fontWeight: '500',
  },
  googleButton: {
    width: '100%',
    height: 55,
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 28,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  googleButtonText: {
    fontSize: 16,
    color: '#000',
    fontWeight: '500',
  },
  footer: {
    flexDirection: 'row',
    marginTop: 40,
  },
  footerText: {
    fontSize: 13,
    color: '#333',
  },
  signInText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#003DA5',
  },
});