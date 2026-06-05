import React, { useState, useEffect } from 'react';
import { Typography, Box, CircularProgress } from '@mui/material';

interface PreparationTimerProps {
  status: string;
  updatedAt: string;
  estimatedPrepTime?: number;
}

export const PreparationTimer: React.FC<PreparationTimerProps> = ({
  status,
  updatedAt,
  estimatedPrepTime,
}) => {
  const [timeLeft, setTimeLeft] = useState<number>(0);

  useEffect(() => {
    if (status !== 'PREPARING' || !estimatedPrepTime) {
      return;
    }

    const start = new Date(updatedAt).getTime();
    const target = start + estimatedPrepTime * 60000;

    const intervalId = setInterval(() => {
      const now = new Date().getTime();
      const diff = Math.max(0, target - now);
      setTimeLeft(diff);
    }, 1000);

    // Run once immediately
    const now = new Date().getTime();
    const diff = Math.max(0, target - now);
    setTimeLeft(diff);

    return () => clearInterval(intervalId);
  }, [status, updatedAt, estimatedPrepTime]);

  if (status !== 'PREPARING' || !estimatedPrepTime) {
    return null;
  }

  const minutes = Math.floor(timeLeft / 60000);
  const seconds = Math.floor((timeLeft % 60000) / 1000);

  const percentage = (timeLeft / (estimatedPrepTime * 60000)) * 100;

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <Box sx={{ position: 'relative', display: 'inline-flex' }}>
        <CircularProgress variant="determinate" value={percentage} size={24} color={percentage < 20 ? 'error' : 'primary'} />
      </Box>
      <Typography variant="body2" sx={{ fontWeight: 'bold', color: percentage < 20 ? 'error.main' : 'text.primary' }}>
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </Typography>
    </Box>
  );
};
