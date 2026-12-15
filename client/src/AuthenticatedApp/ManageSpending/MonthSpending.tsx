import { Stack, Typography } from "@mui/material";
import moment from "moment";
import CircularProgressWithLabel from "./CircularProgressWithLabel";
import IUser from "../../types/user.type";
import { getTransactions, inMonth, isExpense, sumAmounts } from "../../common/transactions";

interface MonthSpendingProps {
  user: IUser;
}

const MonthSpending = ({user}: MonthSpendingProps) => {
  const budget = Number(user.budget) || 0;
  const now = moment();
  const spent = sumAmounts(getTransactions(user).filter(t => isExpense(t) && inMonth(t, now)));
  const progress = budget > 0 ? Math.round((spent / budget) * 100) : 0;

  return (
  <Stack sx={{width: '300px'}} justifyContent='space-evenly' alignItems='center'>
    <Stack alignItems='center'>
      <CircularProgressWithLabel amount={progress}></CircularProgressWithLabel>
      <Typography>ניהול התקציב החודשי</Typography>
    </Stack>
    <Stack direction='row' justifyContent='space-around' sx={{width: 'inherit'}}>
      <Stack>
        <Typography variant='h4' sx={{alignSelf: 'center', color: '#F8A1A1'}}>{spent}₪</Typography>
        <Typography variant='caption'>הוצאת החודש</Typography>
      </Stack>
      <Stack>
        <Typography variant='h4' sx={{alignSelf: 'center', color: '#F87373'}}>{budget - spent}₪</Typography>
        <Typography variant='caption' sx={{fontWeight: 'bold'}}>נשאר לבזבז</Typography>
      </Stack>
    </Stack>
  </Stack>
)};

export default MonthSpending;