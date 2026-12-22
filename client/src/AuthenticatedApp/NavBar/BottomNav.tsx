import { BottomNavigation, BottomNavigationAction, Paper } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { NAV_ITEMS, activeNavIndex, BOTTOM_NAV_HEIGHT } from '../navItems';

const BottomNav = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <Paper
      component='nav'
      square
      sx={{
        display: { xs: 'block', md: 'none' },
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: (theme) => theme.zIndex.appBar,
        borderTop: 1,
        borderColor: 'divider',
        pb: 'env(safe-area-inset-bottom)',
      }}
    >
      <BottomNavigation
        showLabels
        value={activeNavIndex(pathname)}
        onChange={(_, index: number) => navigate(NAV_ITEMS[index].to)}
        sx={{ bgcolor: 'transparent', height: BOTTOM_NAV_HEIGHT }}
      >
        {NAV_ITEMS.map(({ to, shortLabel, Icon }) => (
          <BottomNavigationAction key={to} label={shortLabel} icon={<Icon />} />
        ))}
      </BottomNavigation>
    </Paper>
  );
};

export default BottomNav;
