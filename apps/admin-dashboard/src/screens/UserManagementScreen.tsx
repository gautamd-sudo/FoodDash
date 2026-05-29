import {
  Box,
  Card,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Switch,
  FormControlLabel,
} from '@mui/material';
import { useAppSelector, useAppDispatch } from '../store';
import { updateUserStatus } from '../store/slices/adminSlice';
import { formatPrice } from '@fooddash/shared';

export default function UserManagementScreen() {
  const users = useAppSelector((state) => state.admin.users);
  const dispatch = useAppDispatch();

  const handleToggleStatus = (id: string, currentStatus: 'ACTIVE' | 'SUSPENDED') => {
    const newStatus = currentStatus === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
    dispatch(updateUserStatus({ id, status: newStatus }));
  };

  return (
    <Box>
      <Card sx={{ border: 'none', boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.05)' }}>
        <Box sx={{ p: 3, borderBottom: '1px solid #bbcbba' }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            User Accounts
          </Typography>
        </Box>
        <TableContainer component={Paper} elevation={0}>
          <Table sx={{ minWidth: 650 }}>
            <TableHead sx={{ bgcolor: '#eeeef0' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold' }}>User ID</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Name</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Email</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Role</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>LTV</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Support Cases</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 'bold', textAlign: 'right' }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                  <TableCell component="th" scope="row">
                    {user.id}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    <Chip
                      label={user.role}
                      size="small"
                      color={user.role === 'CUSTOMER' ? 'primary' : 'secondary'}
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell>{formatPrice(user.ltv)}</TableCell>
                  <TableCell>
                    <Typography color={user.supportTickets > 2 ? 'error' : 'textSecondary'}>
                      {user.supportTickets}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={user.status}
                      size="small"
                      sx={{
                        bgcolor:
                          user.status === 'ACTIVE'
                            ? 'rgba(0, 109, 52, 0.1)'
                            : 'rgba(186, 26, 26, 0.1)',
                        color: user.status === 'ACTIVE' ? '#006d34' : '#ba1a1a',
                      }}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <FormControlLabel
                      control={
                        <Switch
                          checked={user.status === 'ACTIVE'}
                          onChange={() => handleToggleStatus(user.id, user.status)}
                          color="primary"
                          size="small"
                        />
                      }
                      label={user.status === 'ACTIVE' ? 'Suspend' : 'Activate'}
                      sx={{ mr: 0 }}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Box>
  );
}
