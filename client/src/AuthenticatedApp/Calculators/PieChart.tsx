import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';
import { Stack, Typography, useTheme } from '@mui/material';
import DonutLargeRounded from '@mui/icons-material/DonutLargeRounded';
import { CATEGORIES } from '../../common/categories';
import { formatMoney, isThisMonth } from '../../common/finance';
import IUser from '../../types/user.type';

const categoryTotals = (user: IUser) => CATEGORIES.map(({ name }) => user.transactions
  .filter((t) => t.type === 'expense' && t.catagory === name && isThisMonth(t))
  .reduce((sum, t) => sum + Number(t.amount), 0));

const PieChart = ({ user }: { user: IUser }) => {
  const theme = useTheme();
  const series = categoryTotals(user);

  if (series.every((value) => value === 0)) {
    return (
      <Stack alignItems='center' spacing={1} sx={{ py: 8, color: 'text.secondary' }}>
        <DonutLargeRounded sx={{ fontSize: 48, opacity: 0.5 }} />
        <Typography>אין הוצאות החודש</Typography>
      </Stack>
    );
  }

  const options: ApexOptions = {
    chart: {
      fontFamily: theme.typography.fontFamily,
      foreColor: theme.palette.text.secondary,
      background: 'transparent',
    },
    theme: { mode: theme.palette.mode },
    labels: CATEGORIES.map((c) => c.name),
    colors: CATEGORIES.map((c) => c.color),
    stroke: { colors: [theme.palette.background.paper], width: 3 },
    dataLabels: { enabled: false },
    legend: { position: 'bottom', fontSize: '14px' },
    tooltip: { y: { formatter: (value: number) => formatMoney(value) } },
    plotOptions: {
      pie: {
        donut: {
          size: '70%',
          labels: {
            show: true,
            value: { formatter: (value: string) => formatMoney(Number(value)) },
            total: {
              show: true,
              label: 'סה"כ',
              color: theme.palette.text.secondary,
              formatter: () => formatMoney(series.reduce((a, b) => a + b, 0)),
            },
          },
        },
      },
    },
  };

  return <Chart options={options} series={series} type='donut' width='100%' height={340} />;
};

export default PieChart;
