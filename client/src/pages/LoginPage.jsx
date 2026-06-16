import { useState } from 'react';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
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
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(form);
      const dest = location.state?.from?.pathname || '/home';
      navigate(dest, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell>
      <Typography sx={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 24 }}>
        Welcome back
      </Typography>
      <Typography
        sx={{
          fontFamily: 'Poppins',
          fontSize: 14,
          color: 'text.secondary',
          mb: 3,
        }}
      >
        Log in to your account
      </Typography>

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
            value={form.email}
            onChange={onChange}
            fullWidth
            required
          />
          <TextField
            name="password"
            type="password"
            label="Password"
            value={form.password}
            onChange={onChange}
            fullWidth
            required
          />
          <Box sx={{ textAlign: 'right', mt: -1 }}>
            <Link
              component={RouterLink}
              to="/forgot-password"
              underline="hover"
              sx={{ fontFamily: 'Poppins', fontSize: 14, color: 'primary.main' }}
            >
              Forgot password?
            </Link>
          </Box>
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
            {submitting ? 'Logging in…' : 'Log In'}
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
        Don&apos;t have an account?{' '}
        <Link
          component={RouterLink}
          to="/signup"
          underline="hover"
          sx={{ color: 'primary.main', fontWeight: 600 }}
        >
          Sign up
        </Link>
      </Typography>
    </AuthShell>
  );
}
