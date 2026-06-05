import React from 'react';
import { View, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { Button, Body, H3, Badge, Colors, Card } from '@fooddash/ui';
import { useGetAddressesQuery, useDeleteAddressMutation } from '../../store/api/addressApi';
import { Address } from '@fooddash/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'SavedAddresses'>;

export default function SavedAddressesScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { data: addresses, isLoading } = useGetAddressesQuery();
  const [deleteAddress] = useDeleteAddressMutation();

  const handleEdit = (id: string) => {
    navigation.navigate('AddEditAddress', { addressId: id });
  };

  const handleDelete = (id: string) => {
    deleteAddress(id);
  };

  const handleAddNew = () => {
    navigation.navigate('AddEditAddress', { addressId: undefined });
  };

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={Colors.light.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.list}>
        {addresses?.map((address: Address) => (
          <Card key={address.id} style={styles.card}>
            <View style={styles.header}>
              <H3>{address.type}</H3>
              {address.isDefault && (
                <Badge variant="primary" label="Default" />
              )}
            </View>
            <Body>{address.line1} {address.line2}</Body>
            <Body>{address.city}, {address.state} {address.zip}</Body>

            <View style={styles.actions}>
              <Button variant="outline" onPress={() => handleEdit(address.id)} title="Edit" style={styles.actionBtn} />
              <View style={styles.spacer} />
              <Button variant="outline" onPress={() => handleDelete(address.id)} title="Delete" style={styles.actionBtn} />
            </View>
          </Card>
        ))}
      </ScrollView>
      <View style={styles.footer}>
        <Button variant="primary" onPress={handleAddNew} title="Add New Address" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.surfaceContainerLowest,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  list: {
    padding: 16,
  },
  card: {
    padding: 16,
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  actions: {
    flexDirection: 'row',
    marginTop: 16,
  },
  actionBtn: {
    flex: 1,
  },
  spacer: {
    width: 16,
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.light.outlineVariant,
  },
});
