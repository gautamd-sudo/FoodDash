import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, SafeAreaView, ActivityIndicator, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { H3, Body, Caption, Colors } from '@fooddash/ui';
import { useGetTicketQuery, useGetTicketMessagesQuery, useAddTicketMessageMutation } from '../../store/api/supportApi';
import { useAppSelector } from '../../store';
import io from 'socket.io-client';

export default function TicketChatScreen({ route, navigation }: any) {
  const { ticketId } = route.params;
  const user = useAppSelector(state => state.auth.user);
  
  const { data: ticket, isLoading: isLoadingTicket } = useGetTicketQuery(ticketId);
  const { data: messages, isLoading: isLoadingMessages, refetch } = useGetTicketMessagesQuery(ticketId);
  const [sendMessage, { isLoading: isSending }] = useAddTicketMessageMutation();
  
  const [inputText, setInputText] = useState('');
  const [liveMessages, setLiveMessages] = useState<any[]>([]);
  const flatListRef = useRef<FlatList>(null);
  const socketRef = useRef<any>(null);

  useEffect(() => {
    if (messages) {
      setLiveMessages(messages);
    }
  }, [messages]);

  useEffect(() => {
    // Connect to websocket namespace
    socketRef.current = io('http://localhost:3001/support', {
      transports: ['websocket'],
    });

    socketRef.current.on('connect', () => {
      socketRef.current.emit('joinTicket', ticketId);
    });

    socketRef.current.on('newMessage', (msg: any) => {
      setLiveMessages(prev => {
        // Prevent duplicates
        if (prev.find(m => m._id === msg._id)) return prev;
        return [...prev, msg];
      });
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    });

    return () => {
      socketRef.current.emit('leaveTicket', ticketId);
      socketRef.current.disconnect();
    };
  }, [ticketId]);

  const handleSend = async () => {
    if (!inputText.trim()) return;
    try {
      await sendMessage({ id: ticketId, content: inputText }).unwrap();
      setInputText('');
    } catch (e) {
      console.error(e);
    }
  };

  const renderMessage = ({ item }: { item: any }) => {
    const isMe = item.senderId?._id === user?.id || item.senderId === user?.id;
    return (
      <View style={[styles.messageBubble, isMe ? styles.myMessage : styles.theirMessage]}>
        {!isMe && <Caption style={styles.senderName}>{item.senderRole === 'AGENT' ? 'Support Agent' : 'System'}</Caption>}
        <Body style={{ color: isMe ? '#fff' : Colors.light.onSurface }}>{item.content}</Body>
        <Caption style={[styles.time, { color: isMe ? 'rgba(255,255,255,0.7)' : Colors.light.outline }]}>
          {new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </Caption>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <H3>←</H3>
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <H3 style={styles.headerTitle} numberOfLines={1}>{ticket?.subject || 'Ticket'}</H3>
          {ticket && <Caption style={{ color: Colors.light.onSurfaceVariant }}>{ticket.status}</Caption>}
        </View>
        <View style={{ width: 40 }} />
      </View>

      <KeyboardAvoidingView 
        style={styles.chatContainer} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {isLoadingTicket || isLoadingMessages ? (
          <ActivityIndicator color={Colors.light.primary} style={{ marginTop: 20 }} />
        ) : (
          <FlatList
            ref={flatListRef}
            data={liveMessages}
            keyExtractor={item => item._id}
            renderItem={renderMessage}
            contentContainerStyle={styles.listContainer}
            onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
          />
        )}

        {ticket?.status !== 'CLOSED' && ticket?.status !== 'RESOLVED' && (
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={inputText}
              onChangeText={setInputText}
              placeholder="Type a message..."
              multiline
            />
            <TouchableOpacity 
              style={[styles.sendButton, !inputText.trim() && { opacity: 0.5 }]} 
              onPress={handleSend}
              disabled={!inputText.trim() || isSending}
            >
              {isSending ? <ActivityIndicator color="#fff" size="small" /> : <H3 style={{ color: '#fff' }}>↑</H3>}
            </TouchableOpacity>
          </View>
        )}
      </KeyboardAvoidingView>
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
  headerTitleContainer: { flex: 1, alignItems: 'center', paddingHorizontal: 16 },
  headerTitle: { fontWeight: 'bold', textAlign: 'center' },
  chatContainer: { flex: 1 },
  listContainer: { padding: 16, paddingBottom: 20 },
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 16,
    marginBottom: 12,
  },
  myMessage: {
    alignSelf: 'flex-end',
    backgroundColor: Colors.light.primary,
    borderBottomRightRadius: 4,
  },
  theirMessage: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.light.surfaceContainerLow,
    borderBottomLeftRadius: 4,
  },
  senderName: { color: Colors.light.primary, fontWeight: 'bold', marginBottom: 4 },
  time: { fontSize: 10, marginTop: 4, alignSelf: 'flex-end' },
  inputContainer: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: Colors.light.surfaceContainerLowest,
    borderTopWidth: 0.5,
    borderTopColor: Colors.light.outlineVariant,
    alignItems: 'flex-end',
  },
  input: {
    flex: 1,
    backgroundColor: Colors.light.surfaceContainerLow,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
    minHeight: 40,
    maxHeight: 100,
    fontSize: 16,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.light.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
    marginBottom: 2,
  },
});
