import React, { useState, useCallback } from 'react';
import { 
  StyleSheet, Text, View, TextInput, TouchableOpacity, 
  SafeAreaView, ScrollView, ActivityIndicator, Alert 
} from 'react-native';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import * as Location from 'expo-location';
import axios from 'axios';
import { router, Stack, useFocusEffect } from 'expo-router';


const LOCATION_IQ_TOKEN = 'pk.23813f2bbbb0cd286587ed812f317ece';

export default function HomeScreen() {
  const [locationAddress, setLocationAddress] = useState<string>('Fetching location...');
  const [hospitals, setHospitals] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const getLocationAndHospitals = async () => {
    setLoading(true);
    let { status } = await Location.requestForegroundPermissionsAsync();
    
    if (status !== 'granted') {
      setLocationAddress('Permission denied');
      setLoading(false);
      return;
    }

    try {
      let location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      const { latitude, longitude } = location.coords;

    
      let reverseGeocode = await Location.reverseGeocodeAsync({ latitude, longitude });
      if (reverseGeocode.length > 0) {
        const addr = reverseGeocode[0];
        setLocationAddress(`${addr.city || addr.district}, ${addr.region}`);
      }

      await fetchNearbyHospitals(latitude, longitude);

    } catch (error) {
      console.error(error);
      setLocationAddress('Location Error');
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getLocationAndHospitals();
    }, [])
  );

  const fetchNearbyHospitals = async (lat: number, lng: number) => {
    try {
    
      const url = `https://us1.locationiq.com/v1/nearby?key=${LOCATION_IQ_TOKEN}&lat=${lat}&lon=${lng}&tag=hospital&radius=5000&format=json`;
      
      const response = await axios.get(url);
      
      
      if (Array.isArray(response.data)) {
        setHospitals(response.data);
      } else {
        setHospitals([]);
      }
    } catch (error) {
      console.log("LocationIQ Error:", error);
      setHospitals([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Ionicons name="person-circle" size={40} color="white" />
        </View>

        <View style={styles.searchBar}>
          <Ionicons name="navigate-circle" size={24} color="#4A80F0" />
          <Text style={styles.locationText} numberOfLines={1}>{locationAddress}</Text>
        </View>

        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#A0A0A0" />
          <TextInput placeholder="Search..." style={styles.textInput} />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {loading ? (
          <ActivityIndicator size="large" color="#4A80F0" style={{ marginTop: 50 }} />
        ) : hospitals.length === 0 ? (
            <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No hospitals found nearby.</Text>
                <TouchableOpacity onPress={getLocationAndHospitals} style={styles.retryButton}>
                    <Text style={styles.retryText}>Refresh</Text>
                </TouchableOpacity>
            </View>
        ) : (
          hospitals.map((hospital, index) => (
            <View key={index} style={styles.hospitalCard}>
              <View style={styles.cardInfo}>
                <FontAwesome5 name="hospital-alt" size={40} color="#4A80F0" />
                <View style={styles.textGroup}>
                  <Text style={styles.hospitalName}>{hospital.name || "Hospital"}</Text>
                  {}
                  <Text style={styles.hospitalAddress} numberOfLines={2}>
                    {hospital.display_name}
                  </Text>
                </View>
              </View>
              <TouchableOpacity 
                style={styles.bookButton}
                onPress={() => Alert.alert("Booking", `Proceed to book at ${hospital.name}?`, 
                  [{ text: "Cancel", style: "cancel" }, 
                    { text: "OK", onPress: () => router.push('/(tabs)/details') }])}
              >
                <Text style={styles.bookButtonText}
                
                >Book Appointment</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: { backgroundColor: '#003DA5', padding: 20, borderBottomLeftRadius: 15, borderBottomRightRadius: 15 },
  headerTop: { flexDirection: 'row', justifyContent: 'flex-end' },
  searchBar: { flexDirection: 'row', backgroundColor: '#FFF', borderRadius: 25, height: 45, alignItems: 'center', paddingHorizontal: 15, marginTop: 10 },
  locationText: { marginLeft: 10, fontSize: 13, color: '#333', fontWeight: '500' },
  textInput: { marginLeft: 10, flex: 1 },
  scrollContent: { padding: 20 },
  emptyContainer: { marginTop: 50, alignItems: 'center' },
  emptyText: { color: '#666', fontSize: 16 },
  retryButton: { marginTop: 15, backgroundColor: '#003DA5', padding: 10, borderRadius: 20, width: 100, alignItems: 'center' },
  retryText: { color: '#FFF' },
  hospitalCard: { backgroundColor: '#F8F9FA', borderRadius: 15, marginBottom: 20, overflow: 'hidden', borderWidth: 1, borderColor: '#EEE' },
  cardInfo: { padding: 15, flexDirection: 'row', alignItems: 'center' },
  textGroup: { marginLeft: 15, flex: 1 },      
  hospitalName: { fontSize: 16, fontWeight: 'bold' },
  hospitalAddress: { fontSize: 11, color: '#666', marginTop: 2 },
  bookButton: { backgroundColor: '#003DA5', height: 45, justifyContent: 'center', alignItems: 'center' },
  bookButtonText: { color: '#FFF', fontWeight: 'bold' }
});