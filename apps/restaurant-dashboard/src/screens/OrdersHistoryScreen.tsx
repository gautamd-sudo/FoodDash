import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Box,
} from '@mui/material';
import { formatPrice } from '@fooddash/shared';

interface HistoricOrder {
  id: string;
  customerName: string;
  itemsSummary: string;
  total: number;
  status: 'COMPLETED' | 'CANCELLED';
  date: string;
}

export default function OrdersHistoryScreen() {
  const historicOrders: HistoricOrder[] = [
    {
      id: 'FD-1078',
      customerName: 'Bruce Banner',
      itemsSummary: '2x Classic Wagyu Burger, 1x Truffle Parmesan Fries',
      total: 3050,
      status: 'COMPLETED',
      date: '2026-05-29 12:15 PM',
    },
    {
      id: 'FD-1077',
      customerName: 'Selina Kyle',
      itemsSummary: '1x Spicy Buffalo Wings, 1x Craft IPA Beer',
      total: 1550,
      status: 'COMPLETED',
      date: '2026-05-29 11:42 AM',
    },
    {
      id: 'FD-1076',
      customerName: 'Clark Kent',
      itemsSummary: '3x Classic Wagyu Burger, 3x Truffle Parmesan Fries',
      total: 5400,
      status: 'COMPLETED',
      date: '2026-05-29 11:10 AM',
    },
    {
      id: 'FD-1075',
      customerName: 'Diana Prince',
      itemsSummary: '1x Chocolate Lava Cake, 1x Craft IPA Beer',
      total: 1350,
      status: 'CANCELLED',
      date: '2026-05-29 10:30 AM',
    },
    {
      id: 'FD-1074',
      customerName: 'Barry Allen',
      itemsSummary: '4x Spicy Buffalo Wings, 4x Truffle Parmesan Fries',
      total: 5800,
      status: 'COMPLETED',
      date: '2026-05-29 09:45 AM',
    },
  ];

  return (
    <Box>
      <TableContainer component={Paper} sx={{ border: '1px solid #bbcbba', boxShadow: 'none' }}>
        <Table sx={{ minWidth: 650 }}>
          <TableHead sx={{ bgcolor: 'rgba(0, 0, 0, 0.02)', borderBottom: '2px solid #bbcbba' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold' }}>Order ID</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Customer</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Items Summary</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }} align="right">
                Total
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Date & Time</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {historicOrders.map((row) => (
              <TableRow
                key={row.id}
                sx={{
                  '&:last-child td, &:last-child th': { border: 0 },
                  '&:hover': { bgcolor: 'rgba(0, 0, 0, 0.01)' },
                }}
              >
                <TableCell component="th" scope="row" sx={{ fontWeight: 'bold' }}>
                  {row.id}
                </TableCell>
                <TableCell>{row.customerName}</TableCell>
                <TableCell>{row.itemsSummary}</TableCell>
                <TableCell align="right" sx={{ fontWeight: 'bold', color: '#006d34' }}>
                  {formatPrice(row.total)}
                </TableCell>
                <TableCell>
                  <Chip
                    label={row.status}
                    size="small"
                    sx={{
                      fontWeight: 'bold',
                      fontSize: 11,
                      bgcolor:
                        row.status === 'COMPLETED'
                          ? 'rgba(0, 109, 52, 0.08)'
                          : 'rgba(186, 26, 26, 0.08)',
                      color: row.status === 'COMPLETED' ? '#006d34' : '#ba1a1a',
                      border: `1px solid ${row.status === 'COMPLETED' ? '#bbcbba' : '#ffdad6'}`,
                    }}
                  />
                </TableCell>
                <TableCell color="text.secondary">{row.date}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
