import React, { useState } from 'react';
import { Box, Typography, TextField, Button, Paper, Stepper, Step, StepLabel, Alert, Chip, Stack } from '@mui/material';
import { useCreateRestaurantMutation } from '../../store/api/restaurantsApi';
import { useNavigate } from 'react-router-dom';

const steps = ['Basic Information', 'Cuisine Types', 'Delivery & Tax'];

export const SetupWizardScreen: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [createRestaurant, { isLoading, error }] = useCreateRestaurantMutation();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [cuisineInput, setCuisineInput] = useState('');
  const [cuisineTypes, setCuisineTypes] = useState<string[]>([]);
  const [deliveryRadiusKm, setDeliveryRadiusKm] = useState('5');
  const [taxRate, setTaxRate] = useState('0');

  const handleAddCuisine = () => {
    if (cuisineInput && !cuisineTypes.includes(cuisineInput)) {
      setCuisineTypes([...cuisineTypes, cuisineInput]);
      setCuisineInput('');
    }
  };

  const handleRemoveCuisine = (cuisine: string) => {
    setCuisineTypes(cuisineTypes.filter(c => c !== cuisine));
  };

  const handleNext = () => setActiveStep((prev) => prev + 1);
  const handleBack = () => setActiveStep((prev) => prev - 1);

  const handleSubmit = async () => {
    try {
      await createRestaurant({
        name,
        address,
        imageUrl,
        cuisineTypes,
        deliveryRadiusKm: Number(deliveryRadiusKm),
        taxSettings: {
          taxRate: Number(taxRate),
          isTaxInclusive: false,
        },
      }).unwrap();
      navigate('/dashboard', { replace: true });
    } catch (err) {
      // Error handled by RTK Query
    }
  };

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>Restaurant Setup Wizard</Typography>
        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}><StepLabel>{label}</StepLabel></Step>
          ))}
        </Stepper>

        {error && <Alert severity="error" sx={{ mb: 3 }}>Failed to register restaurant. Please check your inputs.</Alert>}

        {activeStep === 0 && (
          <Box>
            <TextField fullWidth label="Restaurant Name" value={name} onChange={(e) => setName(e.target.value)} margin="normal" required />
            <TextField fullWidth label="Full Address" value={address} onChange={(e) => setAddress(e.target.value)} margin="normal" required />
            <TextField fullWidth label="Logo/Cover Image URL" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} margin="normal" />
          </Box>
        )}

        {activeStep === 1 && (
          <Box>
            <Typography variant="subtitle1" gutterBottom>Add Cuisine Types</Typography>
            <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
              <TextField fullWidth label="Cuisine (e.g. Italian, Sushi)" value={cuisineInput} onChange={(e) => setCuisineInput(e.target.value)} />
              <Button variant="contained" onClick={handleAddCuisine}>Add</Button>
            </Box>
            <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
              {cuisineTypes.map((c) => (
                <Chip key={c} label={c} onDelete={() => handleRemoveCuisine(c)} sx={{ mb: 1 }} />
              ))}
            </Stack>
          </Box>
        )}

        {activeStep === 2 && (
          <Box>
            <TextField fullWidth label="Delivery Radius (Km)" type="number" value={deliveryRadiusKm} onChange={(e) => setDeliveryRadiusKm(e.target.value)} margin="normal" required />
            <TextField fullWidth label="Tax Rate (%)" type="number" value={taxRate} onChange={(e) => setTaxRate(e.target.value)} margin="normal" required />
          </Box>
        )}

        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
          <Button disabled={activeStep === 0} onClick={handleBack}>Back</Button>
          {activeStep === steps.length - 1 ? (
            <Button variant="contained" color="primary" onClick={handleSubmit} disabled={isLoading}>
              {isLoading ? 'Submitting...' : 'Submit for Approval'}
            </Button>
          ) : (
            <Button variant="contained" onClick={handleNext}>Next</Button>
          )}
        </Box>
      </Paper>
    </Box>
  );
};
