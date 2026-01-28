import React, { useState, useEffect } from 'react';
import { 
    StyleSheet, 
    Text, 
    View, 
    TouchableOpacity, 
    SafeAreaView, 
    ScrollView, 
    Alert,
    ActivityIndicator
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';

// Firebase Imports
import { doc, onSnapshot } from "firebase/firestore";
import { httpsCallable } from "firebase/functions";
import { db, functions } from "../../constants/FirebaseConfig"; 

export default function QueueStatusScreen() {
    const router = useRouter();
  
  // State Management
    const [currentPosition, setCurrentPosition] = useState<number | null>(null);
    const [estimatedTime, setEstimatedTime] = useState<number | null>(null);
    const [loading, setLoading] = useState(true);
    const [shuffling, setShuffling] = useState(false);

  
    const userId = "user_1"; 
    const hospitalId = "HOSP123";

    useEffect(() => {
    const docRef = doc(db, "hospitals", hospitalId);

    const unsubscribe = onSnapshot(docRef, (snapshot) => {
        if (snapshot.exists()) {
            const data = snapshot.data();
            const waitingList = data.waitingList || [];
            const avgTime = data.averageTimePerPatient || 7.5; //

            const index = waitingList.indexOf(userId);
        
        if (index !== -1) {
            const pos = index + 1;
            setCurrentPosition(pos);
            setEstimatedTime(Math.round((pos - 1) * avgTime)); 
        } else {
            setCurrentPosition(0);
            setEstimatedTime(0);
        }
    }
    setLoading(false);
    }, (error) => {
        console.error("Firestore Listener Error:", error);
        setLoading(false);
    });

    return () => unsubscribe();
}, []);

    const handleShuffle = async () => {
    if (currentPosition === 0) return;
    
    setShuffling(true);
    try {
        const smartShuffle = httpsCallable(functions, 'smartShuffle');
        await smartShuffle({ hospitalId, userId });
        Alert.alert("Success", "You have successfully swapped positions!");
    } catch (error: any) {
        Alert.alert("Shuffle Failed", error.message || "You might be at the end of the queue.");
    } finally {
        setShuffling(false);
    }
};

    return (
    <SafeAreaView style={styles.container}>
      {}
        <Stack.Screen 
            options={{ 
            headerShown: true,
            headerTitle: "Queue Status",
            headerTitleAlign: 'left',
            headerStyle: { backgroundColor: '#003DA5' },
            headerTintColor: '#fff',
            headerLeft: () => (
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="chevron-back-circle" size={32} color="white" />
                </TouchableOpacity>
        ),
        }} 
    />

    <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.mainCardContainer}>
        
          {}
            <View style={styles.innerSectionCard}>
                <View style={styles.cardRow}>
                <Text style={styles.sectionLabel}>Estimated{"\n"}Time</Text>
                <View style={styles.valueRow}>
                {loading ? (
                    <ActivityIndicator color="#003DA5" size="large" />
                ) : (
                    <>
                    <Text style={styles.bigValueText}>{estimatedTime}</Text>
                    <Text style={styles.unitText}>min</Text>
                </>
                )}
            </View>
            </View>
            <Text style={styles.footerInstruction}>Be in hospital on time</Text>
            </View>

          {}
            <View style={[styles.innerSectionCard, { marginTop: 20 }]}>
            <View style={styles.cardRow}>
                <Text style={styles.sectionLabel}>Current{"\n"}Position</Text>
                <Text style={styles.bigValueText}>{loading ? "--" : currentPosition}</Text>
            </View>
            
            <View style={styles.shuffleContent}>
                <Text style={styles.shuffleInstruction}>
                    Exchange your position by Smart Shuffle
                </Text>
                <TouchableOpacity 
                    style={[styles.shuffleButton, shuffling && { opacity: 0.6 }]} 
                    onPress={handleShuffle}
                    disabled={shuffling || loading}
                >
                {shuffling ? (
                    <ActivityIndicator color="#FFF" />
                ) : (
                    <Text style={styles.shuffleButtonText}>Shuffle</Text>
                )}
                </TouchableOpacity>
            </View>
            </View>

        </View>
      </ScrollView>

      {}
      <TouchableOpacity style={styles.helpFooter}>
        <View style={styles.helpLeft}>
          <MaterialCommunityIcons name="chat-alert" size={32} color="#003DA5" />
          <Text style={styles.helpLabel}>Need any help?</Text>
        </View>
        <Ionicons name="chevron-forward" size={24} color="#000" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7F7',
  },
  backButton: {
    marginLeft: 10,
  },
  scrollContent: {
    padding: 15,
    paddingTop: 25,
  },
  mainCardContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    padding: 20,
    minHeight: 520,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  innerSectionCard: {
    borderWidth: 1.5,
    borderColor: '#E0E0E0',
    borderRadius: 20,
    padding: 22,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  sectionLabel: {
    fontSize: 22,
    fontWeight: '600',
    color: '#000',
    lineHeight: 28,
  },
  valueRow: {
    alignItems: 'center',
  },
  bigValueText: {
    fontSize: 85,
    fontWeight: 'bold',
    color: '#003DA5',
    lineHeight: 90,
  },
  unitText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#003DA5',
    marginTop: -15,
  },
  footerInstruction: {
    fontSize: 18,
    color: '#333',
    marginTop: 20,
    fontWeight: '500',
  },
  shuffleContent: {
    alignItems: 'center',
    marginTop: 5,
  },
  shuffleInstruction: {
    fontSize: 18,
    textAlign: 'center',
    color: '#000',
    marginVertical: 18,
    paddingHorizontal: 15,
    lineHeight: 24,
  },
  shuffleButton: {
    backgroundColor: '#003DA5',
    paddingVertical: 14,
    paddingHorizontal: 65,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  shuffleButtonText: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
  helpFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFF',
    paddingVertical: 18,
    paddingHorizontal: 25,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  helpLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  helpLabel: {
    fontSize: 19,
    marginLeft: 12,
    color: '#000',
    fontWeight: '500',
  },
});