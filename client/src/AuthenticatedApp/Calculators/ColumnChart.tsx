import Chart from "react-apexcharts";
import ITransaction from "../../types/transaction.type";
import { monthlyTotals } from "../../common/transactions";

const MONTHS_TO_SHOW = 6;

var options = {
  // colors: ['green', 'red'],
  plotOptions: {
    bar: {
      horizontal: false,
      columnWidth: '55%',
      endingShape: 'rounded',
    },
  },
  dataLabels: {
    enabled: false
  },
  stroke: {
    show: true,
    width: 2,
    colors: ['transparent']
  }
};

interface ColumnChartProps {
  transactions: ITransaction[];
}

const ColumnChart = ({transactions}: ColumnChartProps) => {
  const months = monthlyTotals(transactions, MONTHS_TO_SHOW);
  const series = [
    { name: 'הוצאות', data: months.map(m => m.expense) },
    { name: 'הכנסות', data: months.map(m => m.income) },
  ];

  return (
    <Chart
      options={{...options, xaxis: { categories: months.map(m => m.label) }}}
      series={series}
      type="bar"
      width="400px"
    />
  );
};

export default ColumnChart;