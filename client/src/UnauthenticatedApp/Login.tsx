import {
  Button, IconButton, InputAdornment, Link, Stack, TextField
} from '@mui/material';
import VisibilityRounded from '@mui/icons-material/VisibilityRounded';
import VisibilityOffRounded from '@mui/icons-material/VisibilityOffRounded';
import { FormEvent, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import { login } from '../services/auth.service';
import { useAlert } from '../providers/Alert';

const Login = () => {
  const alert = useAlert();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (!username || !password) return;
    setLoading(true);

    login(username, password).then(
      () => {
        window.location.reload();
      },
      () => {
        setLoading(false);
        alert.error('שם משתמש או סיסמה שגויים');
      }
    );
  };

  return (
    <AuthLayout title='מעקב כספים' subtitle='ניהול התקציב שלך, בקלות'>
      <Stack component='form' spacing={2} onSubmit={handleLogin}>
        <TextField
          required
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          label='שם משתמש'
          autoComplete='username'
        />
        <TextField
          required
          value={password}
          type={showPassword ? 'text' : 'password'}
          onChange={(e) => setPassword(e.target.value)}
          label='סיסמה'
          autoComplete='current-password'
          InputProps={{
            endAdornment: (
              <InputAdornment position='end'>
                <IconButton
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'הסתרת סיסמה' : 'הצגת סיסמה'}
                  edge='end'
                >
                  {showPassword ? <VisibilityOffRounded /> : <VisibilityRounded />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
        <Button type='submit' variant='contained' size='large' disabled={loading}>
          {loading ? 'מתחבר...' : 'התחברות'}
        </Button>
        <Link component={RouterLink} to='/register' color='secondary' textAlign='center' underline='hover'>
          עוד אין לכם משתמש? הירשמו עכשיו
        </Link>
      </Stack>
    </AuthLayout>
  );
};

export default Login;
