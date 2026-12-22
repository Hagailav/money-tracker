import { SvgIconComponent } from '@mui/icons-material';
import LocalGasStationRounded from '@mui/icons-material/LocalGasStationRounded';
import RestaurantRounded from '@mui/icons-material/RestaurantRounded';
import CheckroomRounded from '@mui/icons-material/CheckroomRounded';
import TheaterComedyRounded from '@mui/icons-material/TheaterComedyRounded';
import CategoryRounded from '@mui/icons-material/CategoryRounded';
import PaymentsRounded from '@mui/icons-material/PaymentsRounded';
import { brand } from '../providers/ThemeProvider/createAppTheme';

export interface CategoryInfo {
  name: string;
  color: string;
  Icon: SvgIconComponent;
}

// Order matters: the pie chart series is built in this order.
export const CATEGORIES: CategoryInfo[] = [
  { name: 'דלק', color: '#F5A524', Icon: LocalGasStationRounded },
  { name: 'אוכל', color: '#F87373', Icon: RestaurantRounded },
  { name: 'ביגוד', color: '#8B6BCE', Icon: CheckroomRounded },
  { name: 'תרבות', color: '#14A39A', Icon: TheaterComedyRounded },
  { name: 'שונות', color: '#64748B', Icon: CategoryRounded },
];

export const INCOME_CATEGORY: CategoryInfo = { name: 'הכנסה', color: brand.income, Icon: PaymentsRounded };

export const getCategory = (name: unknown) =>
  CATEGORIES.find((c) => c.name === name) ?? CATEGORIES[CATEGORIES.length - 1];
