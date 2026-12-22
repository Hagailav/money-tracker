import {
  Card, CardContent, Stack, Typography
} from '@mui/material';
import saving from '../../assets/saving.png';
import broken from '../../assets/broken.png';
import StatBox from '../../components/StatBox';
import { formatMoney, totals } from '../../common/finance';
import { brand } from '../../providers/ThemeProvider/createAppTheme';
import IUser from '../../types/user.type';

const BalanceDetails = ({ user }: { user: IUser }) => {
  const { income, expense, balance } = totals(user);

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent sx={{ p: { xs: 2.5, md: 3 }, textAlign: 'center' }}>
        <Typography variant='subtitle1' color='text.secondary'>
          מאזן כספי
        </Typography>
        <Typography
          variant='h2'
          color={balance < 0 ? 'error.main' : 'primary.main'}
          sx={{ fontWeight: 700, my: 2, fontSize: { xs: '2.75rem', md: '3.5rem' } }}
          dir='ltr'
        >
          {formatMoney(balance)}
        </Typography>
        <Stack direction='row' spacing={1.5}>
          <StatBox
            label='סך כל ההכנסות'
            value={formatMoney(income)}
            color={brand.income}
            icon={<img src={saving} alt='' width={48} height={48} />}
          />
          <StatBox
            label='סך כל ההוצאות'
            value={formatMoney(expense)}
            color={brand.expense}
            icon={<img src={broken} alt='' width={48} height={48} />}
          />
        </Stack>
      </CardContent>
    </Card>
  );
};

export default BalanceDetails;
