import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Switch, Alert, ScrollView } from 'react-native';
import { useGetProfileQuery, useUpdateProfileMutation, useChangePasswordMutation } from '../../store/api/usersApi';

export const ProfileScreen: React.FC<any> = ({ navigation }) => {
  const { data: user, isLoading, refetch } = useGetProfileQuery();
  const [updateProfile, { isLoading: isUpdating }] = useUpdateProfileMutation();
  const [changePassword, { isLoading: isChangingPassword }] = useChangePasswordMutation();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [pushEnabled, setPushEnabled] = useState(false);
  const [emailEnabled, setEmailEnabled] = useState(false);

  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  useEffect(() => {
    if (user) {
      setName(user.firstName + ' ' + user.lastName);
      setPhone(user.phoneNumber || '');
      setPushEnabled(user.notificationPreferences?.push || false);
      setEmailEnabled(user.notificationPreferences?.email || false);
    }
  }, [user]);

  const handleUpdateProfile = async () => {
    try {
      await updateProfile({
        firstName: name.split(' ')[0],
        lastName: name.split(' ').slice(1).join(' '),
        phoneNumber: phone,
        notificationPreferences: {
          push: pushEnabled,
          email: emailEnabled,
          sms: false,
        },
      }).unwrap();
      Alert.alert('Success', 'Profile updated successfully');
      refetch();
    } catch (error: any) {
      Alert.alert('Error', error.data?.message || 'Failed to update profile');
    }
  };

  const handleChangePassword = async () => {
    try {
      await changePassword({ oldPassword, newPassword }).unwrap();
      Alert.alert('Success', 'Password changed successfully');
      setOldPassword('');
      setNewPassword('');
    } catch (error: any) {
      Alert.alert('Error', error.data?.message || 'Failed to change password');
    }
  };

  if (isLoading) return <View style={styles.center}><Text>Loading...</Text></View>;

  return (
    <ScrollView style={styles.container}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <Text style={styles.header}>Profile Settings</Text>
        <Button title="Refer & Earn" onPress={() => navigation.navigate('Referral')} />
      </View>

      <Text style={styles.label}>Name</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} />

      <Text style={styles.label}>Phone Number</Text>
      <TextInput style={styles.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />

      <Text style={styles.subheader}>Notification Preferences</Text>
      <View style={styles.switchRow}>
        <Text>Push Notifications</Text>
        <Switch value={pushEnabled} onValueChange={setPushEnabled} />
      </View>
      <View style={styles.switchRow}>
        <Text>Email Notifications</Text>
        <Switch value={emailEnabled} onValueChange={setEmailEnabled} />
      </View>

      <Button title={isUpdating ? "Updating..." : "Save Profile"} onPress={handleUpdateProfile} disabled={isUpdating} />

      <Text style={styles.subheader}>Change Password</Text>
      <TextInput style={styles.input} value={oldPassword} onChangeText={setOldPassword} secureTextEntry placeholder="Old Password" />
      <TextInput style={styles.input} value={newPassword} onChangeText={setNewPassword} secureTextEntry placeholder="New Password" />

      <Button title={isChangingPassword ? "Changing..." : "Change Password"} onPress={handleChangePassword} disabled={isChangingPassword} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  subheader: { fontSize: 18, fontWeight: 'bold', marginTop: 30, marginBottom: 10 },
  label: { fontSize: 14, color: '#666', marginBottom: 5 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 5, marginBottom: 15 },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
});
