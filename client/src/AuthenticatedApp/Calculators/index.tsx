import {
  Card, CardContent, Grid, Typography
} from '@mui/material';
import { ReactNode } from 'react';
import ColumnChart from './ColumnChart';
import PieChart from './PieChart';
import PageHeader from '../../components/PageHeader';
import { currentMonthLabel } from '../../common/finance';
import * as AuthService from '../../services/auth.service';

const ChartCard = ({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) => (
  <Card sx={{ height: '100%' }}>
    <CardContent sx={{ p: { xs: 2, md: 3 } }}>
      <Typography variant='subtitle1' sx={{ fontWeight: 600 }}>{title}</Typography>
      <Typography variant='body2' color='text.secondary' sx={{ mb: 1 }}>{subtitle}</Typography>
      {children}
    </CardContent>
  </Card>
);

const Calculators = () => {
  const user = AuthService.getCurrentUser();

  return (
    <>
      <PageHeader title='גרפים וסטטיסטיקות' subtitle={currentMonthLabel()} />
      <Grid container spacing={{ xs: 2, md: 3 }}>
        <Grid item xs={12} md={5}>
          <ChartCard title='הוצאות לפי קטגוריה' subtitle='החודש הנוכחי'>
            <PieChart user={user} />
          </ChartCard>
        </Grid>
        <Grid item xs={12} md={7}>
          <ChartCard title='הכנסות והוצאות' subtitle={`שנת ${new Date().getFullYear()}`}>
            <ColumnChart user={user} />
          </ChartCard>
        </Grid>
      </Grid>
    </>
  );
};

export default Calculators;
