import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';
import { useMediaQuery, useTheme } from '@mui/material';
import { formatMoney, isThisYear, transactionMonth } from '../../common/finance';
import { brand } from '../../providers/ThemeProvider/createAppTheme';
import IUser from '../../types/user.type';

const MONTHS = ['ינו׳', 'פבר׳', 'מרץ', 'אפר׳', 'מאי', 'יוני', 'יולי', 'אוג׳', 'ספט׳', 'אוק׳', 'נוב׳', 'דצמ׳'];

const monthlyTotals = (user: IUser, type: 'income' | 'expense') => user.transactions
  .filter((t) => t.type === type && isThisYear(t))
  .reduce((months, t) => {
    months[transactionMonth(t)] += Number(t.amount);
    return months;
  }, new Array(12).fill(0) as number[]);

const ColumnChart = ({ user }: { user: IUser }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  // On small screens show only the last 6 months (up to the current one) so bars stay readable.
  const end = isMobile ? new Date().getMonth() + 1 : 12;
  const start = isMobile ? Math.max(0, end - 6) : 0;
  const visible = <T,>(data: T[]) => data.slice(start, end);

  const series = [
    { name: 'הוצאות', data: visible(monthlyTotals(user, 'expense')) },
    { name: 'הכנסות', data: visible(monthlyTotals(user, 'income')) },
  ];

  const options: ApexOptions = {
    chart: {
      fontFamily: theme.typography.fontFamily,
      foreColor: theme.palette.text.secondary,
      background: 'transparent',
      toolbar: { show: false },
    },
    theme: { mode: theme.palette.mode },
    colors: [brand.expense, brand.income],
    plotOptions: { bar: { columnWidth: '60%', borderRadius: 4 } },
    dataLabels: { enabled: false },
    stroke: { show: true, width: 2, colors: ['transparent'] },
    grid: { borderColor: theme.palette.divider, strokeDashArray: 4 },
    legend: { position: 'top', fontSize: '14px' },
    xaxis: { categories: visible(MONTHS), axisBorder: { show: false }, axisTicks: { show: false } },
    yaxis: { labels: { formatter: (value: number) => formatMoney(value) } },
    tooltip: { y: { formatter: (value: number) => formatMoney(value) } },
  };

  return <Chart options={options} series={series} type='bar' width='100%' height={340} />;
};

export default ColumnChart;
