import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Switch } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { Button, Body, Colors, Input, SearchBar } from '@fooddash/ui';
import { useGetAddressByIdQuery, useCreateAddressMutation, useUpdateAddressMutation } from '../../store/api/addressApi';
import { Address } from '@fooddash/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'AddEditAddress'>;
type AddEditAddressRouteProp = RouteProp<RootStackParamList, 'AddEditAddress'>;

export default function AddEditAddressScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<AddEditAddressRouteProp>();
  const addressId = route.params?.addressId;
  const isEditing = !!addressId;

  const { data: existingAddress } = useGetAddressByIdQuery(addressId as string, {
    skip: !isEditing,
  });

  const [createAddress] = useCreateAddressMutation();
  const [updateAddress] = useUpdateAddressMutation();

  const [form, setForm] = useState<Partial<Address>>({
    type: 'Home',
    line1: '',
    line2: '',
    city: '',
    state: '',
    zip: '',
    isDefault: false,
  });

  useEffect(() => {
    if (existingAddress) {
      setForm(existingAddress);
    }
  }, [existingAddress]);

  const handleChange = (field: keyof Address, value: any) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    try {
      if (isEditing && addressId) {
        await updateAddress({ id: addressId, body: form }).unwrap();
      } else {
        await createAddress(form as Omit<Address, 'id'>).unwrap();
      }
      navigation.goBack();
    } catch (error) {
      console.error('Failed to save address:', error);
    }
  };

  const handleMockAutocomplete = (text: string) => {
    setForm(prev => ({
      ...prev,
      line1: '1600 Amphitheatre Pkwy',
      city: 'Mountain View',
      state: 'CA',
      zip: '94043',
    }));
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.form}>
        <View style={styles.searchContainer}>
          <SearchBar
            value=""
            onChangeText={() => {}}
            onSubmitEditing={(e) => handleMockAutocomplete(e.nativeEvent.text)}
            placeholder="Search Google Maps..."
          />
        </View>

        <Input
          label="Address Line 1"
          value={form.line1}
          onChangeText={(val) => handleChange('line1', val)}
          placeholder="123 Main St"
        />
        <Input
          label="Address Line 2"
          value={form.line2}
          onChangeText={(val) => handleChange('line2', val)}
          placeholder="Apt 4B (Optional)"
        />
        <Input
          label="City"
          value={form.city}
          onChangeText={(val) => handleChange('city', val)}
          placeholder="New York"
        />
        <Input
          label="State"
          value={form.state}
          onChangeText={(val) => handleChange('state', val)}
          placeholder="NY"
        />
        <Input
          label="Zip Code"
          value={form.zip}
          onChangeText={(val) => handleChange('zip', val)}
          placeholder="10001"
        />
        <Input
          label="Address Type"
          value={form.type}
          onChangeText={(val) => handleChange('type', val)}
          placeholder="Home, Work, Other"
        />

        <View style={styles.switchRow}>
          <Body>Set as Default Address</Body>
          <Switch
            value={form.isDefault}
            onValueChange={(val) => handleChange('isDefault', val)}
            trackColor={{ false: Colors.light.outline, true: Colors.light.primary }}
          />
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <Button variant="primary" onPress={handleSave} title="Save Address" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.surfaceContainerLowest,
  },
  form: {
    padding: 16,
  },
  searchContainer: {
    marginBottom: 24,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 32,
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.light.outlineVariant,
  },
});
