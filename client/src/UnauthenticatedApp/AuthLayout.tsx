import { alpha, Box, Card, Stack, Typography } from '@mui/material';
import { ReactNode } from 'react';
import logo from '../assets/logo.png';
import { brand } from '../providers/ThemeProvider/createAppTheme';

interface AuthLayoutProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

const AuthLayout = ({ title, subtitle, children }: AuthLayoutProps) => (
  <Box
    sx={{
      minHeight: '100dvh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      p: 2,
      background: `radial-gradient(circle at 15% 10%, ${alpha(brand.coral, 0.22)}, transparent 45%),
        radial-gradient(circle at 85% 90%, ${alpha(brand.teal, 0.18)}, transparent 45%)`,
    }}
  >
    <Card sx={{ width: '100%', maxWidth: 460, p: { xs: 3, sm: 5 } }}>
      <Stack alignItems='center' sx={{ mb: 3 }}>
        <img src={logo} alt='' width={84} height={84} />
        <Typography variant='h4' color='primary' sx={{ mt: 1 }}>
          {title}
        </Typography>
        {subtitle && (
          <Typography color='text.secondary' textAlign='center'>
            {subtitle}
          </Typography>
        )}
      </Stack>
      {children}
    </Card>
  </Box>
);

export default AuthLayout;
