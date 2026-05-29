export const formatPrice = (cents: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(cents / 100);
};

export const formatDistance = (meters: number): string => {
  const miles = meters / 1609.34;
  return `${miles.toFixed(1)} mi`;
};

export const formatTime = (minutes: number): string => {
  if (minutes < 60) {
    return `${minutes} min`;
  }
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
};

export const getStatusLabel = (status: string): string => {
  const labels: Record<string, string> = {
    PENDING: 'Incoming',
    ACCEPTED: 'Accepted',
    PREPARING: 'Preparing',
    READY: 'Ready',
    ASSIGNED: 'Assigned',
    ARRIVED_MERCHANT: 'Arrived at Restaurant',
    PICKED_UP: 'Out for Delivery',
    ARRIVED_CUSTOMER: 'Arrived at Customer',
    DELIVERED: 'Delivered',
    CANCELLED: 'Cancelled',
  };
  return labels[status] ?? status;
};

export const getStatusColorMap = (status: string): { bg: string; text: string; border: string } => {
  const colorMaps: Record<string, { bg: string; text: string; border: string }> = {
    PENDING: { bg: '#fff5e6', text: '#a33800', border: '#ffdbce' },
    ACCEPTED: { bg: '#eefcf3', text: '#006d34', border: '#bbcbba' },
    PREPARING: { bg: '#fff5e6', text: '#a33800', border: '#ffdbce' },
    READY: { bg: '#eefcf3', text: '#006d34', border: '#bbcbba' },
    ASSIGNED: { bg: '#f0f4f8', text: '#004f24', border: '#b8c8d8' },
    ARRIVED_MERCHANT: { bg: '#f0f4f8', text: '#004f24', border: '#b8c8d8' },
    PICKED_UP: { bg: '#eefcf3', text: '#006d34', border: '#bbcbba' },
    ARRIVED_CUSTOMER: { bg: '#eefcf3', text: '#006d34', border: '#bbcbba' },
    DELIVERED: { bg: '#eefcf3', text: '#006d34', border: '#bbcbba' },
    CANCELLED: { bg: '#fff0f0', text: '#ba1a1a', border: '#ffdad6' },
  };
  return colorMaps[status] ?? { bg: '#f9f9fc', text: '#1a1c1e', border: '#dadadc' };
};

export const validateEmail = (email: string): boolean => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const validatePhone = (phone: string): boolean => {
  const regex = /^\+?[1-9]\d{1,14}$/;
  return regex.test(phone);
};
