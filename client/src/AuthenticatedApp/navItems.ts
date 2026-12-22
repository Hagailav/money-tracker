import { SvgIconComponent } from '@mui/icons-material';
import HomeRounded from '@mui/icons-material/HomeRounded';
import InsertChartRounded from '@mui/icons-material/InsertChartRounded';
import PersonRounded from '@mui/icons-material/PersonRounded';

export const BOTTOM_NAV_HEIGHT = 64;

export interface NavItem {
  to: string;
  label: string;
  shortLabel: string;
  Icon: SvgIconComponent;
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'ניהול הכנסות והוצאות', shortLabel: 'ראשי', Icon: HomeRounded },
  { to: '/calculators', label: 'מצב חודשי', shortLabel: 'גרפים', Icon: InsertChartRounded },
  { to: '/users', label: 'ניהול פרטי משתמש', shortLabel: 'פרופיל', Icon: PersonRounded },
];

export const activeNavIndex = (pathname: string) => {
  const index = NAV_ITEMS.findIndex((item) => item.to !== '/' && pathname.startsWith(item.to));
  return index === -1 ? 0 : index;
};
