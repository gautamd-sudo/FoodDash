import { Box, Card, CardContent, Typography, Grid } from '@mui/material';

export default function AnalyticsScreen() {
  return (
    <Box>
      <Grid container spacing={3}>
        <Grid size={{ xs: 12 }}>
          <Card>
            <CardContent sx={{ p: 4, textAlign: 'center' }}>
              <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2 }}>
                Demand Heatmaps & User Retention
              </Typography>
              <Typography variant="body1" color="text.secondary">
                This section will integrate with Chart.js and Mapbox to display real-time order
                density maps and cohort retention funnels.
              </Typography>
              <Box
                sx={{
                  mt: 4,
                  height: 400,
                  bgcolor: 'rgba(0, 109, 52, 0.05)',
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px dashed #006d34',
                }}
              >
                <Typography color="primary" sx={{ fontWeight: 'bold' }}>
                  Map Overlay Placeholder
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
