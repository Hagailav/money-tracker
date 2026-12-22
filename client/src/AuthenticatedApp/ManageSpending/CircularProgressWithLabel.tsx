import { alpha, Box, CircularProgress, Typography } from '@mui/material';

interface CircularProgressWithLabelProps {
  amount: number;
}

const SIZE = 168;

const CircularProgressWithLabel = ({ amount }: CircularProgressWithLabelProps) => {
  const color = amount > 95 ? 'error.main' : 'primary.main';

  return (
    <Box sx={{ position: 'relative', display: 'inline-flex' }}>
      <CircularProgress
        variant='determinate'
        value={100}
        size={SIZE}
        thickness={4}
        sx={{ color: (theme) => alpha(theme.palette.primary.main, 0.12) }}
      />
      <CircularProgress
        variant='determinate'
        value={Math.min(amount, 100)}
        size={SIZE}
        thickness={4}
        sx={{
          color,
          position: 'absolute',
          top: 0,
          insetInlineStart: 0,
          '& .MuiCircularProgress-circle': { strokeLinecap: 'round' },
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography variant='h4' sx={{ color }} dir='ltr'>
          {`${amount}%`}
        </Typography>
        <Typography variant='caption' color='text.secondary'>
          מהתקציב
        </Typography>
      </Box>
    </Box>
  );
};

export default CircularProgressWithLabel;
