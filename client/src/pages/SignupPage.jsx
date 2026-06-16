import { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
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

export default function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await signup(form);
      navigate('/home', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Sign up failed. Try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell>
      <Typography sx={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 24 }}>
        Create your account
      </Typography>
      <Typography
        sx={{
          fontFamily: 'Poppins',
          fontSize: 14,
          color: 'text.secondary',
          mb: 3,
        }}
      >
        Join the discussion board
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Box component="form" onSubmit={onSubmit}>
        <Stack spacing={2.5}>
          <TextField
            name="name"
            label="Name"
            value={form.name}
            onChange={onChange}
            fullWidth
            required
          />
          <TextField
            name="username"
            label="Username"
            value={form.username}
            onChange={onChange}
            fullWidth
            required
          />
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
            helperText="At least 6 characters"
            value={form.password}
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
            {submitting ? 'Creating account…' : 'Sign Up'}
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
        Already have an account?{' '}
        <Link
          component={RouterLink}
          to="/login"
          underline="hover"
          sx={{ color: 'primary.main', fontWeight: 600 }}
        >
          Log in
        </Link>
      </Typography>
    </AuthShell>
  );
}
