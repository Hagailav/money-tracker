import {
  AppBar, Box, Stack, Toolbar, Typography
} from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import NavLink from './NavLink';
import Greeting from './Greeting';
import ColorModeButton from './ColorModeButton';
import LogoutButton from './LogoutButton';
import logo from '../../assets/logo.png';
import { NAV_ITEMS, activeNavIndex } from '../navItems';

const NavBar = () => {
  const { pathname } = useLocation();
  const activeIndex = activeNavIndex(pathname);

  return (
    <AppBar position='sticky' sx={{ pt: 'env(safe-area-inset-top)' }}>
      <Toolbar sx={{ gap: 1, minHeight: { xs: 60, md: 68 } }}>
        <Stack
          direction='row'
          alignItems='center'
          spacing={1}
          component={RouterLink}
          to='/'
          sx={{ textDecoration: 'none', flexShrink: 0 }}
        >
          <img src={logo} alt='' width={36} height={36} />
          <Typography variant='h6' color='primary' noWrap sx={{ fontWeight: 700 }}>
            מעקב כספים
          </Typography>
        </Stack>

        <Stack
          component='nav'
          direction='row'
          spacing={0.5}
          sx={{ display: { xs: 'none', md: 'flex' }, mx: 3 }}
        >
          {NAV_ITEMS.map((item, index) => (
            <NavLink key={item.to} item={item} active={index === activeIndex} />
          ))}
        </Stack>

        <Box sx={{ flexGrow: 1 }} />

        <Box sx={{ display: { xs: 'none', sm: 'block' }, mx: 1 }}>
          <Greeting />
        </Box>
        <ColorModeButton />
        <LogoutButton />
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;
