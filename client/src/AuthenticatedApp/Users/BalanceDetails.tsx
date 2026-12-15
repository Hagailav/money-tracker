import { Stack, Typography } from "@mui/material";
import saving from '../../assets/saving.png'
import broken from '../../assets/broken.png'
import IUser from "../../types/user.type";
import { getTransactions, totals } from "../../common/transactions";

interface BalanceDetailsProps {
  user: IUser;
}

const BalanceDetails = ({user}: BalanceDetailsProps) => {
  const { income, expense } = totals(getTransactions(user));
  const balance = (Number(user.balance) || 0) + income - expense;

  return (
  <Stack sx={{width: '400px'}} alignItems='center'>
    <Typography color='#F87373' variant='h1'>
          {balance}₪
    </Typography>
    <Typography variant='h6'>
          מאזן כספי
    </Typography>
    <Stack direction='row' justifyContent='space-around' sx={{width: 'inherit'}}>
      <Stack>
        <img src={saving} alt='saving' height='80px' width='80px'></img>
        <Typography variant='body2' sx={{alignSelf: 'center'}}>{income}</Typography>
        <Typography variant='caption'>סך כל ההכנסות</Typography>
      </Stack>
      <Stack>
        <img src={broken} alt='broken' height='80px' width='80px'></img>
        <Typography variant='body2' sx={{alignSelf: 'center'}}>{expense}</Typography>
        <Typography variant='caption'>סך כל ההוצאות</Typography>
      </Stack>
    </Stack>
  </Stack>
)};

export default BalanceDetails;