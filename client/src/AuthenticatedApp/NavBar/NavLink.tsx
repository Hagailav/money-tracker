import { alpha, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { NavItem } from '../navItems';

interface NavLinkProps {
  item: NavItem;
  active: boolean;
}

const NavLink = ({ item: { to, label, Icon }, active }: NavLinkProps) => (
  <Button
    component={RouterLink}
    to={to}
    startIcon={<Icon />}
    aria-current={active ? 'page' : undefined}
    sx={{
      color: active ? 'primary.main' : 'text.secondary',
      bgcolor: (theme) => (active ? alpha(theme.palette.primary.main, 0.1) : 'transparent'),
      px: 2,
      '& .MuiButton-startIcon': { marginInlineStart: 0, marginInlineEnd: 1 },
    }}
  >
    {label}
  </Button>
);

export default NavLink;
