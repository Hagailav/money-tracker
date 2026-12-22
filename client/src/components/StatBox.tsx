import { alpha, Box, Typography } from '@mui/material';
import { ReactNode } from 'react';

interface StatBoxProps {
  label: string;
  value: string;
  color: string;
  icon?: ReactNode;
}

const StatBox = ({ label, value, color, icon }: StatBoxProps) => (
  <Box
    sx={{
      flex: 1,
      p: 2,
      borderRadius: 4,
      textAlign: 'center',
      bgcolor: alpha(color, 0.08),
    }}
  >
    {icon}
    <Typography variant='h5' sx={{ color, fontSize: { xs: '1.3rem', sm: '1.5rem' } }} dir='ltr'>
      {value}
    </Typography>
    <Typography variant='body2' color='text.secondary'>
      {label}
    </Typography>
  </Box>
);

export default StatBox;
