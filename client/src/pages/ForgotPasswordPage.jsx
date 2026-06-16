import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Alert,
  Box,
  Button,
  Link,
  Stack,
  TextField,
  Typography,
} from '@mui/material';

import AuthShell from '../components/AuthShell';
import { authApi } from '../api/auth';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setSubmitting(true);
    try {
      const data = await authApi.forgotPassword(email);
      setMessage(data.message);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell>
      <Typography sx={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 24 }}>
        Forgot password?
      </Typography>
      <Typography
        sx={{
          fontFamily: 'Poppins',
          fontSize: 14,
          color: 'text.secondary',
          mb: 3,
        }}
      >
        Enter your email and we&apos;ll send a reset link.
      </Typography>

      {message && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {message}
        </Alert>
      )}
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Box component="form" onSubmit={onSubmit}>
        <Stack spacing={2.5}>
          <TextField
            name="email"
            type="email"
            label="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
            {submitting ? 'Sending…' : 'Send reset link'}
          </Button>
        </Stack>
      </Box>

      <Typography
        sx={{
          fontFamily: 'Poppins',
          fontSize: 14,
          color: 'text.secondary',
          textAlign: 'center',
          mt: 3,
        }}
      >
        <Link
          component={RouterLink}
          to="/login"
          underline="hover"
          sx={{ color: 'primary.main', fontWeight: 600 }}
        >
          Back to log in
        </Link>
      </Typography>
    </AuthShell>
  );
}
