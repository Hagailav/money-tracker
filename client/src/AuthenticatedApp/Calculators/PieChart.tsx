import { Stack, Typography } from "@mui/material";
import Chart from "react-apexcharts";
import ITransaction from "../../types/transaction.type";
import { expensesByCategory } from "../../common/transactions";

const colors = ['#FFE0E0', '#F87373', '#8B6BCE', '#6BCEBE', '#FFF0BB'];

interface PieChartProps {
  transactions: ITransaction[];
}

const PieChart = ({transactions}: PieChartProps) => {
  const byCategory = expensesByCategory(transactions);
  const labels = Object.keys(byCategory);

  if (labels.length === 0) {
    return (
      <Stack sx={{width: '400px'}} justifyContent='center' alignItems='center'>
        <Typography color='text.secondary'>אין עדיין הוצאות להצגה</Typography>
      </Stack>
    );
  }

  return (
    <Chart options={{labels, colors}} series={Object.values(byCategory)} type="donut" width="400px" />
  );
};

export default PieChart;