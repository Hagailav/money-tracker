import { Stack, Typography } from '@mui/material';
import { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

const PageHeader = ({ title, subtitle, action }: PageHeaderProps) => (
  <Stack
    direction='row'
    alignItems='center'
    justifyContent='space-between'
    spacing={2}
    sx={{ mb: { xs: 2, md: 3 } }}
  >
    <div>
      <Typography variant='h5' component='h1' sx={{ fontSize: { xs: '1.35rem', md: '1.6rem' } }}>
        {title}
      </Typography>
      {subtitle && (
        <Typography variant='body2' color='text.secondary'>
          {subtitle}
        </Typography>
      )}
    </div>
    {action}
  </Stack>
);

export default PageHeader;
