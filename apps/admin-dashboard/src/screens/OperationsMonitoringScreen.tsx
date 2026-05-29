import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
} from '@mui/material';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import WarningIcon from '@mui/icons-material/Warning';

export default function OperationsMonitoringScreen() {
  return (
    <Box>
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                Real-time Fleet Telemetry
              </Typography>
              <Box
                sx={{
                  mt: 2,
                  height: 500,
                  bgcolor: '#eeeef0',
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Typography color="text.secondary">Live Map Interface Loading...</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                Active Alerts
              </Typography>
              <List>
                <ListItem sx={{ bgcolor: 'rgba(186, 26, 26, 0.05)', borderRadius: 1, mb: 1 }}>
                  <ListItemIcon>
                    <WarningIcon color="error" />
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <Typography sx={{ fontWeight: 'bold', color: 'error.main' }}>
                        High Delivery Delay
                      </Typography>
                    }
                    secondary="Downtown Sector - Average ETA > 45 mins"
                  />
                </ListItem>
                <ListItem sx={{ bgcolor: 'rgba(0, 109, 52, 0.05)', borderRadius: 1 }}>
                  <ListItemIcon>
                    <LocalShippingIcon sx={{ color: '#006d34' }} />
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <Typography sx={{ fontWeight: 'bold', color: '#006d34' }}>
                        Fleet Status Normal
                      </Typography>
                    }
                    secondary="284 active drivers on shift"
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
