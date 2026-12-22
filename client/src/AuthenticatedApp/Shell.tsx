import { Box, Container } from '@mui/material';
import { Outlet } from 'react-router-dom';
import NavBar from './NavBar';
import BottomNav from './NavBar/BottomNav';
import { BOTTOM_NAV_HEIGHT } from './navItems';

const Shell = () => (
  <Box sx={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column' }}>
    <NavBar />
    <Container
      component='main'
      maxWidth='lg'
      sx={{
        flexGrow: 1,
        pt: { xs: 2, md: 4 },
        pb: { xs: `calc(${BOTTOM_NAV_HEIGHT + 24}px + env(safe-area-inset-bottom))`, md: 4 },
      }}
    >
      <Outlet />
    </Container>
    <BottomNav />
  </Box>
);

export default Shell;
