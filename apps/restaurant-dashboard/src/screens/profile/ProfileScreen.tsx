import React, { useState, useEffect } from 'react';
import { Box, Typography, TextField, Button, Alert, Paper, Switch, FormControlLabel, Divider } from '@mui/material';
import { useGetProfileQuery, useUpdateProfileMutation, useChangePasswordMutation } from '../../store/api/usersApi';

export const ProfileScreen: React.FC = () => {
  const { data: user, isLoading, refetch } = useGetProfileQuery();
  const [updateProfile, { isLoading: isUpdating }] = useUpdateProfileMutation();
  const [changePassword, { isLoading: isChangingPassword }] = useChangePasswordMutation();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [pushEnabled, setPushEnabled] = useState(false);
  const [emailEnabled, setEmailEnabled] = useState(false);

  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (user) {
      setName(user.firstName + ' ' + user.lastName);
      setPhone(user.phoneNumber || '');
      setPushEnabled(user.notificationPreferences?.push || false);
      setEmailEnabled(user.notificationPreferences?.email || false);
    }
  }, [user]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateProfile({
        firstName: name.split(' ')[0],
        lastName: name.split(' ').slice(1).join(' '),
        phoneNumber: phone,
        notificationPreferences: { push: pushEnabled, email: emailEnabled, sms: false },
      }).unwrap();
      setSuccessMsg('Profile updated successfully!');
      setErrorMsg('');
      refetch();
    } catch (err: any) {
      setErrorMsg(err.data?.message || 'Failed to update profile');
      setSuccessMsg('');
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await changePassword({ oldPassword, newPassword }).unwrap();
      setSuccessMsg('Password changed successfully!');
      setErrorMsg('');
      setOldPassword('');
      setNewPassword('');
    } catch (err: any) {
      setErrorMsg(err.data?.message || 'Failed to change password');
      setSuccessMsg('');
    }
  };

  if (isLoading) return <Typography>Loading profile...</Typography>;

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
        <Typography variant="h5" gutterBottom>Restaurant Manager Profile</Typography>

        {errorMsg && <Alert severity="error" sx={{ mb: 2 }}>{errorMsg}</Alert>}
        {successMsg && <Alert severity="success" sx={{ mb: 2 }}>{successMsg}</Alert>}

        <form onSubmit={handleUpdateProfile}>
          <TextField fullWidth label="Full Name" value={name} onChange={(e) => setName(e.target.value)} margin="normal" />
          <TextField fullWidth label="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} margin="normal" />

          <Typography variant="h6" sx={{ mt: 3, mb: 1 }}>Notification Preferences</Typography>
          <FormControlLabel control={<Switch checked={pushEnabled} onChange={(e) => setPushEnabled(e.target.checked)} />} label="Push Notifications" />
          <FormControlLabel control={<Switch checked={emailEnabled} onChange={(e) => setEmailEnabled(e.target.checked)} />} label="Email Notifications" />

          <Button type="submit" variant="contained" disabled={isUpdating} sx={{ mt: 2, display: 'block' }}>
            {isUpdating ? 'Saving...' : 'Save Profile'}
          </Button>
        </form>

        <Divider sx={{ my: 4 }} />

        <Typography variant="h6" gutterBottom>Change Password</Typography>
        <form onSubmit={handleChangePassword}>
          <TextField fullWidth type="password" label="Old Password" value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} margin="normal" required />
          <TextField fullWidth type="password" label="New Password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} margin="normal" required />

          <Button type="submit" variant="contained" color="secondary" disabled={isChangingPassword} sx={{ mt: 2 }}>
            {isChangingPassword ? 'Changing...' : 'Change Password'}
          </Button>
        </form>
      </Paper>
    </Box>
  );
};
