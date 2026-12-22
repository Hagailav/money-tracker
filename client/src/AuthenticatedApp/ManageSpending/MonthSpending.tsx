import {
  Alert, Card, CardContent, Stack, Typography
} from '@mui/material';
import CircularProgressWithLabel from './CircularProgressWithLabel';
import StatBox from '../../components/StatBox';
import { formatMoney, monthExpenses } from '../../common/finance';
import { brand } from '../../providers/ThemeProvider/createAppTheme';
import IUser from '../../types/user.type';

const MonthSpending = ({ user }: { user: IUser }) => {
  const spent = monthExpenses(user);
  const budget = Number(user.budget) || 0;
  const percentage = budget ? Math.floor((spent / budget) * 100) : 0;
  const left = budget - spent;

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
        <Typography variant='subtitle1' sx={{ fontWeight: 600 }}>
          ניהול התקציב החודשי
        </Typography>
        <Typography variant='body2' color='text.secondary'>
          {`תקציב: ${formatMoney(budget)}`}
        </Typography>

        <Stack alignItems='center' sx={{ my: 3 }}>
          <CircularProgressWithLabel amount={percentage} />
        </Stack>

        {percentage > 95 && (
          <Alert severity='warning' sx={{ mb: 2, borderRadius: 3 }}>
            אנא שים לב כי כמות ההוצאות גדולה
          </Alert>
        )}

        <Stack direction='row' spacing={1.5}>
          <StatBox label='הוצאת החודש' value={formatMoney(spent)} color={brand.expense} />
          <StatBox
            label='נשאר לבזבז'
            value={formatMoney(left)}
            color={left < 0 ? brand.expense : brand.income}
          />
        </Stack>
      </CardContent>
    </Card>
  );
};

export default MonthSpending;
