import { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from '@mui/material';
import { useGetTicketsQuery, useUpdateTicketMutation, useGetTicketMessagesQuery, useAddTicketMessageMutation } from '../store/api/supportApi';

export default function SupportDashboardScreen() {
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');
  const { data, isLoading, refetch } = useGetTicketsQuery({ page, limit: 10, status: statusFilter || undefined });
  const [updateTicket] = useUpdateTicketMutation();
  const [addMessage] = useAddTicketMessageMutation();

  const [selectedTicket, setSelectedTicket] = useState<any>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [messageText, setMessageText] = useState('');

  const { data: messages } = useGetTicketMessagesQuery(selectedTicket?._id, { skip: !selectedTicket });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'OPEN': return 'error';
      case 'IN_PROGRESS': return 'primary';
      case 'WAITING_ON_CUSTOMER': return 'warning';
      case 'RESOLVED':
      case 'CLOSED': return 'success';
      default: return 'default';
    }
  };

  const handleUpdateStatus = async (id: string, status: string) => {
    await updateTicket({ id, status });
    refetch();
  };

  const handleOpenChat = (ticket: any) => {
    setSelectedTicket(ticket);
    setChatOpen(true);
  };

  const handleSendMessage = async () => {
    if (!messageText.trim() || !selectedTicket) return;
    await addMessage({ id: selectedTicket._id, content: messageText });
    setMessageText('');
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
          Support Tickets
        </Typography>
        <FormControl sx={{ minWidth: 200 }} size="small">
          <InputLabel>Filter Status</InputLabel>
          <Select
            value={statusFilter}
            label="Filter Status"
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="OPEN">Open</MenuItem>
            <MenuItem value="IN_PROGRESS">In Progress</MenuItem>
            <MenuItem value="WAITING_ON_CUSTOMER">Waiting on Customer</MenuItem>
            <MenuItem value="RESOLVED">Resolved</MenuItem>
            <MenuItem value="CLOSED">Closed</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: 3 }}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: 'background.default' }}>
              <TableCell><strong>Subject</strong></TableCell>
              <TableCell><strong>Customer</strong></TableCell>
              <TableCell><strong>Category</strong></TableCell>
              <TableCell><strong>Status</strong></TableCell>
              <TableCell><strong>Priority</strong></TableCell>
              <TableCell><strong>Created</strong></TableCell>
              <TableCell><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 3 }}>
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : data?.data?.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 3 }}>
                  No tickets found
                </TableCell>
              </TableRow>
            ) : (
              data?.data?.map((ticket) => (
                <TableRow key={ticket._id} hover>
                  <TableCell>
                    <Typography sx={{ fontWeight: 'bold' }}>{ticket.subject}</Typography>
                    <Typography variant="caption" color="text.secondary" noWrap sx={{ maxWidth: 200, display: 'block' }}>
                      {ticket.description}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    {ticket.userId?.name}<br />
                    <Typography variant="caption" color="text.secondary">{ticket.userId?.email}</Typography>
                  </TableCell>
                  <TableCell>{ticket.category.replace(/_/g, ' ')}</TableCell>
                  <TableCell>
                    <Chip label={ticket.status.replace(/_/g, ' ')} color={getStatusColor(ticket.status) as any} size="small" />
                  </TableCell>
                  <TableCell>{ticket.priority}</TableCell>
                  <TableCell>{new Date(ticket.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Button variant="outlined" size="small" onClick={() => handleOpenChat(ticket)}>
                      View & Chat
                    </Button>
                    {ticket.status !== 'RESOLVED' && ticket.status !== 'CLOSED' && (
                      <Button variant="text" size="small" color="success" onClick={() => handleUpdateStatus(ticket._id, 'RESOLVED')} sx={{ ml: 1 }}>
                        Resolve
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3, gap: 2 }}>
        <Button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
          Previous
        </Button>
        <Typography sx={{ alignSelf: 'center' }}>
          Page {page} of {data?.pages || 1}
        </Typography>
        <Button disabled={!data || page >= data.pages} onClick={() => setPage((p) => p + 1)}>
          Next
        </Button>
      </Box>

      {/* Chat Dialog */}
      <Dialog open={chatOpen} onClose={() => setChatOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          Ticket Chat - {selectedTicket?.subject}
          <Typography variant="caption" sx={{ display: 'block' }} color="text.secondary">
            Status: {selectedTicket?.status.replace(/_/g, ' ')}
          </Typography>
        </DialogTitle>
        <DialogContent dividers sx={{ display: 'flex', flexDirection: 'column', height: 400 }}>
          <Box sx={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 2, mb: 2 }}>
            {messages?.map((msg: any) => {
              const isMe = msg.senderRole === 'AGENT';
              return (
                <Box key={msg._id} sx={{ alignSelf: isMe ? 'flex-end' : 'flex-start', maxWidth: '80%' }}>
                  <Typography variant="caption" color="text.secondary">
                    {msg.senderRole === 'CUSTOMER' ? selectedTicket?.userId?.name : 'Agent'} - {new Date(msg.createdAt).toLocaleTimeString()}
                  </Typography>
                  <Paper sx={{ p: 1.5, backgroundColor: isMe ? 'primary.light' : 'grey.100', color: isMe ? 'primary.contrastText' : 'text.primary', borderRadius: 2 }}>
                    <Typography variant="body2">{msg.content}</Typography>
                  </Paper>
                </Box>
              );
            })}
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <TextField
              fullWidth
              size="small"
              placeholder="Type your reply..."
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              disabled={selectedTicket?.status === 'CLOSED'}
            />
            <Button variant="contained" onClick={handleSendMessage} disabled={selectedTicket?.status === 'CLOSED' || !messageText.trim()}>
              Send
            </Button>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setChatOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
