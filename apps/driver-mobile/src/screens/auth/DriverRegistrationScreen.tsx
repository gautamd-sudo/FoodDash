import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, Text } from 'react-native';
import { Button, Input, Colors, Typography } from '@fooddash/ui';
import { useAppDispatch } from '../../store';
import { registerDriverProfile } from '../../store/slices/driverProfileSlice';

export default function DriverRegistrationScreen() {
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);
  
  // Registration state
  const [personalDetails, setPersonalDetails] = useState({
    fullName: '',
    dateOfBirth: '',
    phoneNumber: '',
    address: ''
  });
  
  const [vehicleInfo, setVehicleInfo] = useState({
    make: '',
    model: '',
    year: '',
    color: '',
    licensePlate: '',
    registrationNumber: ''
  });
  
  const [drivingLicense, setDrivingLicense] = useState({
    number: '',
    expiryDate: '',
    frontImageUrl: 'https://via.placeholder.com/150', // Mock upload
    backImageUrl: 'https://via.placeholder.com/150'
  });
  
  const [identityDocuments, setIdentityDocuments] = useState({
    type: 'SSN',
    number: '',
    frontImageUrl: 'https://via.placeholder.com/150',
    backImageUrl: 'https://via.placeholder.com/150'
  });
  
  const [bankAccountDetails, setBankAccountDetails] = useState({
    accountName: '',
    accountNumber: '',
    routingNumber: '',
    bankName: ''
  });

  const [step, setStep] = useState(1);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await dispatch(registerDriverProfile({
        personalDetails,
        vehicleInfo: {
          ...vehicleInfo,
          year: parseInt(vehicleInfo.year, 10)
        },
        drivingLicense,
        identityDocuments,
        bankAccountDetails
      })).unwrap();
    } catch (e) {
      console.error(e);
      alert('Registration Failed: ' + e);
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => {
    if (step < 4) setStep(step + 1);
    else handleSubmit();
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <Typography variant="h2">Driver Application</Typography>
        <Typography variant="body1" color={Colors.light.onSurfaceVariant}>Step {step} of 4</Typography>
      </View>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {step === 1 && (
          <View style={styles.stepContainer}>
            <Typography variant="h3" style={styles.stepTitle}>Personal Details</Typography>
            <Input label="Full Name" value={personalDetails.fullName} onChangeText={(t) => setPersonalDetails({ ...personalDetails, fullName: t })} />
            <Input label="Date of Birth (YYYY-MM-DD)" value={personalDetails.dateOfBirth} onChangeText={(t) => setPersonalDetails({ ...personalDetails, dateOfBirth: t })} />
            <Input label="Phone Number" value={personalDetails.phoneNumber} onChangeText={(t) => setPersonalDetails({ ...personalDetails, phoneNumber: t })} keyboardType="phone-pad" />
            <Input label="Address" value={personalDetails.address} onChangeText={(t) => setPersonalDetails({ ...personalDetails, address: t })} />
          </View>
        )}

        {step === 2 && (
          <View style={styles.stepContainer}>
            <Typography variant="h3" style={styles.stepTitle}>Vehicle Information</Typography>
            <Input label="Make (e.g. Toyota)" value={vehicleInfo.make} onChangeText={(t) => setVehicleInfo({ ...vehicleInfo, make: t })} />
            <Input label="Model (e.g. Prius)" value={vehicleInfo.model} onChangeText={(t) => setVehicleInfo({ ...vehicleInfo, model: t })} />
            <Input label="Year" value={vehicleInfo.year} onChangeText={(t) => setVehicleInfo({ ...vehicleInfo, year: t })} keyboardType="numeric" />
            <Input label="Color" value={vehicleInfo.color} onChangeText={(t) => setVehicleInfo({ ...vehicleInfo, color: t })} />
            <Input label="License Plate" value={vehicleInfo.licensePlate} onChangeText={(t) => setVehicleInfo({ ...vehicleInfo, licensePlate: t })} />
            <Input label="Registration Number" value={vehicleInfo.registrationNumber} onChangeText={(t) => setVehicleInfo({ ...vehicleInfo, registrationNumber: t })} />
          </View>
        )}

        {step === 3 && (
          <View style={styles.stepContainer}>
            <Typography variant="h3" style={styles.stepTitle}>Documents</Typography>
            <Input label="Driving License Number" value={drivingLicense.number} onChangeText={(t) => setDrivingLicense({ ...drivingLicense, number: t })} />
            <Input label="License Expiry (YYYY-MM-DD)" value={drivingLicense.expiryDate} onChangeText={(t) => setDrivingLicense({ ...drivingLicense, expiryDate: t })} />
            <Input label="SSN / ID Number" value={identityDocuments.number} onChangeText={(t) => setIdentityDocuments({ ...identityDocuments, number: t })} />
            <Typography variant="body2" color={Colors.light.onSurfaceVariant} style={{marginTop: 8}}>
              Note: Image uploads are handled automatically for this demo.
            </Typography>
          </View>
        )}

        {step === 4 && (
          <View style={styles.stepContainer}>
            <Typography variant="h3" style={styles.stepTitle}>Bank Account</Typography>
            <Input label="Account Name" value={bankAccountDetails.accountName} onChangeText={(t) => setBankAccountDetails({ ...bankAccountDetails, accountName: t })} />
            <Input label="Bank Name" value={bankAccountDetails.bankName} onChangeText={(t) => setBankAccountDetails({ ...bankAccountDetails, bankName: t })} />
            <Input label="Account Number" value={bankAccountDetails.accountNumber} onChangeText={(t) => setBankAccountDetails({ ...bankAccountDetails, accountNumber: t })} keyboardType="numeric" />
            <Input label="Routing Number" value={bankAccountDetails.routingNumber} onChangeText={(t) => setBankAccountDetails({ ...bankAccountDetails, routingNumber: t })} keyboardType="numeric" />
          </View>
        )}
      </ScrollView>
      <View style={styles.footer}>
        {step > 1 && (
          <Button title="Back" onPress={prevStep} variant="outline" style={{ flex: 1, marginRight: 8 }} />
        )}
        <Button 
          title={step < 4 ? "Next" : "Submit Application"} 
          onPress={nextStep} 
          loading={loading}
          style={{ flex: 2 }} 
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    padding: 24,
    paddingTop: 60,
    backgroundColor: Colors.light.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.outlineVariant,
  },
  scrollContent: {
    padding: 24,
  },
  stepContainer: {
    gap: 16,
  },
  stepTitle: {
    marginBottom: 8,
  },
  footer: {
    flexDirection: 'row',
    padding: 24,
    paddingBottom: 40,
    backgroundColor: Colors.light.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.light.outlineVariant,
  }
});
