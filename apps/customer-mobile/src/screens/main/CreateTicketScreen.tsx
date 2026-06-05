import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, TouchableOpacity, TextInput, ActivityIndicator, Alert, ScrollView } from 'react-native';
import { H2, H3, Body, Button, Colors } from '@fooddash/ui';
import { useCreateTicketMutation } from '../../store/api/supportApi';
import { TicketCategory } from '@fooddash/types';
import { Picker } from '@react-native-picker/picker';

export default function CreateTicketScreen({ navigation }: any) {
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<TicketCategory>(TicketCategory.GENERAL_INQUIRY);
  const [createTicket, { isLoading }] = useCreateTicketMutation();

  const handleCreate = async () => {
    if (!subject.trim() || !description.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      const ticket = await createTicket({
        subject,
        description,
        category,
      }).unwrap();
      
      navigation.replace('TicketChat', { ticketId: ticket._id });
    } catch (e: any) {
      Alert.alert('Error', e?.data?.message || 'Failed to create ticket');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <H3>←</H3>
        </TouchableOpacity>
        <H2 style={styles.headerTitle}>New Ticket</H2>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.field}>
          <Body style={styles.label}>Category</Body>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={category}
              onValueChange={(val) => setCategory(val)}
            >
              <Picker.Item label="General Inquiry" value={TicketCategory.GENERAL_INQUIRY} />
              <Picker.Item label="Order Issue" value={TicketCategory.ORDER_ISSUE} />
              <Picker.Item label="Refund Request" value={TicketCategory.REFUND_REQUEST} />
              <Picker.Item label="Account Issue" value={TicketCategory.ACCOUNT_ISSUE} />
              <Picker.Item label="Driver Complaint" value={TicketCategory.DRIVER_COMPLAINT} />
            </Picker>
          </View>
        </View>

        <View style={styles.field}>
          <Body style={styles.label}>Subject</Body>
          <TextInput
            style={styles.input}
            value={subject}
            onChangeText={setSubject}
            placeholder="Brief subject"
          />
        </View>

        <View style={styles.field}>
          <Body style={styles.label}>Description</Body>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={description}
            onChangeText={setDescription}
            placeholder="Please describe your issue in detail"
            multiline
            numberOfLines={6}
            textAlignVertical="top"
          />
        </View>

        <Button
          variant="primary"
          onPress={handleCreate}
          disabled={isLoading}
          style={{ marginTop: 24 }}
        >
          {isLoading ? 'Creating...' : 'Submit Ticket'}
        </Button>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.light.background },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 0.5, borderBottomColor: Colors.light.outlineVariant,
    backgroundColor: Colors.light.surfaceContainerLowest,
  },
  backButton: { padding: 8 },
  headerTitle: { fontWeight: 'bold' },
  content: { padding: 16 },
  field: { marginBottom: 20 },
  label: { fontWeight: 'bold', marginBottom: 8, color: Colors.light.onSurface },
  input: {
    backgroundColor: Colors.light.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: Colors.light.outlineVariant,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  textArea: { minHeight: 120 },
  pickerContainer: {
    backgroundColor: Colors.light.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: Colors.light.outlineVariant,
    borderRadius: 8,
    overflow: 'hidden',
  },
});
