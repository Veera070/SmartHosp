import { router } from "expo-router";
import React, { FC, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import RNPickerSelect from "react-native-picker-select";

type VisitType = "new" | "follow";

const DetailsScreen: FC = () => {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [dob, setDob] = useState("");
  const [specialty, setSpecialty] = useState<string | null>(null);
  const [visitType, setVisitType] = useState<VisitType>("new");
  const [symptoms, setSymptoms] = useState("");
  const [insurance, setInsurance] = useState("");
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

  const specialties = [
    { label: "Cardiology", value: "cardiology" },
    { label: "Dermatology", value: "dermatology" },
    { label: "Pediatrics", value: "pediatrics" },
    { label: "General Medicine", value: "general" },
    { label: "Neurology", value: "neurology" },
    { label: "Orthopedics", value: "orthopedics" },
    { label: "Ophthalmology", value: "ophthalmology" },
    { label: "Psychiatry", value: "psychiatry" },
    { label: "ENT", value: "ent" },
  ];

  const handleConfirmDate = (date: Date) => {
    setDob(date.toLocaleDateString());
    setDatePickerVisibility(false);
  };

  const handleDone = () => {
    const mobileRegex = /^[0-9]{10}$/;

    if (!name.trim() || !mobile.trim() || !dob || !specialty) {
      Alert.alert("Required Fields", "Please fill in all mandatory fields.");
      return;
    }

    if (!mobileRegex.test(mobile)) {
      Alert.alert("Invalid Mobile", "Please enter a valid 10-digit mobile number.");
      return;
    }

    router.push("/(tabs)/Queue");
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Details</Text>
      </View>

      <ScrollView contentContainerStyle={styles.form}>
        <Text style={styles.label}>Name *</Text>
        <TextInput 
          style={styles.input} 
          value={name}
          onChangeText={setName}
          placeholder="Enter full name"
        />

        <Text style={styles.label}>Mobile Number *</Text>
        <TextInput
          style={styles.input}
          keyboardType="phone-pad"
          value={mobile}
          onChangeText={setMobile}
          placeholder="10-digit number"
          maxLength={10}
        />

        <Text style={styles.label}>Date Of Birth *</Text>
        <TouchableOpacity 
          style={styles.inputWithIcon} 
          onPress={() => setDatePickerVisibility(true)}
        >
          <Text style={styles.flexInput}>{dob || "Select Date"}</Text>
          <Text style={styles.icon}>📅</Text>
        </TouchableOpacity>

        <DateTimePickerModal
          isVisible={isDatePickerVisible}
          mode="date"
          onConfirm={handleConfirmDate}
          onCancel={() => setDatePickerVisibility(false)}
          maximumDate={new Date()}
        />

        <Text style={styles.label}>Specialty *</Text>
        <View style={styles.dropdownContainer}>
          <RNPickerSelect
            onValueChange={(value) => setSpecialty(value)}
            items={specialties}
            placeholder={{ label: "Select Specialty...", value: null }}
            style={pickerSelectStyles}
          />
        </View>

        <Text style={styles.label}>Visit Type:</Text>
        <View style={styles.radioGroup}>
            <TouchableOpacity style={styles.radioRow} onPress={() => setVisitType("new")}>
              <View style={styles.radioOuter}>
                {visitType === "new" && <View style={styles.radioInner} />}
              </View>
              <Text style={styles.radioText}>New Patient</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.radioRow} onPress={() => setVisitType("follow")}>
              <View style={styles.radioOuter}>
                {visitType === "follow" && <View style={styles.radioInner} />}
              </View>
              <Text style={styles.radioText}>Follow-up</Text>
            </TouchableOpacity>
        </View>

        <Text style={styles.label}>Symptoms (Optional)</Text>
        <TextInput 
          style={styles.input} 
          value={symptoms}
          onChangeText={setSymptoms}
        />

        <Text style={styles.label}>Insurance ID (Optional)</Text>
        <TextInput 
          style={styles.input} 
          value={insurance}
          onChangeText={setInsurance}
        />

        <TouchableOpacity style={styles.button} onPress={handleDone}>
          <Text style={styles.buttonText}>Done</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: { height: 56, backgroundColor: "#003DA5", flexDirection: "row", alignItems: "center", paddingHorizontal: 16 },
  backArrow: { color: "#fff", fontSize: 32, marginRight: 10, marginTop: -5 },
  headerTitle: { color: "#fff", fontSize: 18, fontWeight: "600" },
  form: { padding: 20, paddingBottom: 40 },
  label: { fontSize: 14, marginBottom: 6, marginTop: 14, color: "#000", fontWeight: '500' },
  input: { height: 44, borderWidth: 1, borderColor: "#000", borderRadius: 22, paddingHorizontal: 16 },
  inputWithIcon: { flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#000", borderRadius: 22, paddingHorizontal: 16, height: 44 },
  flexInput: { flex: 1, color: '#000' },
  dropdownContainer: { borderWidth: 1, borderColor: "#000", borderRadius: 22, height: 44, justifyContent: 'center' },
  icon: { fontSize: 16 },
  radioGroup: { flexDirection: 'row', gap: 20 },
  radioRow: { flexDirection: "row", alignItems: "center", marginTop: 10 },
  radioOuter: { width: 20, height: 20, borderRadius: 10, borderWidth: 1, borderColor: "#000", alignItems: "center", justifyContent: "center", marginRight: 8 },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: "#000" },
  radioText: { fontSize: 14 },
  button: { backgroundColor: "#003DA5", height: 48, borderRadius: 24, justifyContent: "center", alignItems: "center", marginTop: 30 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});

const pickerSelectStyles = StyleSheet.create({
  inputIOS: { fontSize: 14, paddingHorizontal: 16, color: 'black', paddingRight: 30 },
  inputAndroid: { fontSize: 14, paddingHorizontal: 16, color: 'black', paddingRight: 30 },
});

export default DetailsScreen;