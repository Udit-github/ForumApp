import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Alert,
  Box,
  Button,
  Stack,
  TextField,
  Typography,
} from '@mui/material';

import AuthShell from '../components/AuthShell';
import { authApi } from '../api/auth';
import { useAuth } from '../context/AuthContext';

export default function ResetPasswordPage() {
  const { token } = useParams();
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const [form, setForm] = useState({ password: '', confirm: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) {
      setError('Passwords do not match.');
      return;
    }
    setSubmitting(true);
    try {
      const data = await authApi.resetPassword(token, form.password);
      setUser(data.user); // reset logs the user straight in
      navigate('/home', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Reset failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell>
      <Typography sx={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 24 }}>
        Set a new password
      </Typography>
      <Typography
        sx={{
          fontFamily: 'Poppins',
          fontSize: 14,
          color: 'text.secondary',
          mb: 3,
        }}
      >
        Choose a new password for your account.
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Box component="form" onSubmit={onSubmit}>
        <Stack spacing={2.5}>
          <TextField
            name="password"
            type="password"
            label="New password"
            helperText="At least 6 characters"
            value={form.password}
            onChange={onChange}
            fullWidth
            required
          />
          <TextField
            name="confirm"
            type="password"
            label="Confirm password"
            value={form.confirm}
            onChange={onChange}
            fullWidth
            required
          />
          <Button
            type="submit"
            variant="contained"
            disableElevation
            disabled={submitting}
            sx={{
              fontFamily: 'Montserrat',
              fontWeight: 600,
              fontSize: 16,
              textTransform: 'none',
              borderRadius: 1.5,
              py: 1.25,
            }}
          >
            {submitting ? 'Saving…' : 'Reset password'}
          </Button>
        </Stack>
      </Box>
    </AuthShell>
  );
}
