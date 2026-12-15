import { Card, CardContent, Stack, Typography, Divider } from "@mui/material";
import ColumnChart from "./ColumnChart";
import PieChart from "./PieChart";
import * as AuthService from "../../services/auth.service";
import { getTransactions } from "../../common/transactions";

const Calculators = () => {
  const transactions = getTransactions(AuthService.getCurrentUser());

  return (
  <Card sx={{width: '900px', height: '400px'}}>
    <CardContent>
    <Typography color='#F87373' variant='h6'>
        גרפים וסטטיסטיקות
      </Typography>
    <Stack direction='row' justifyContent='space-between'>
      <PieChart transactions={transactions}/>
      <Divider orientation="vertical" sx={{height: 'auto'}}></Divider>
      <ColumnChart transactions={transactions}/>
    </Stack>
    </CardContent>
  </Card>
)};

export default Calculators;