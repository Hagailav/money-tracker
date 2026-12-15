import { Card, CardContent, Stack, Typography, Divider } from "@mui/material";
import { useState } from "react";
import TransactionDetails from "./TransactionsDetails";
import MonthSpending from "./MonthSpending";
import * as AuthService from "../../services/auth.service";
import IUser from "../../types/user.type";

const ManageSpending = () => {
  const [user, setUser] = useState<IUser>(() => AuthService.getCurrentUser());

  return (
  <Card sx={{width: '900px', height: '400px'}}>
    <CardContent>
      <Typography color='#F87373' variant='h6'>
      ניהול הוצאות והכנסות
        </Typography>
      <Stack direction='row' justifyContent='space-between'>
        <MonthSpending user={user}/>
        <Divider orientation="vertical" sx={{height: 'auto'}}></Divider>
        <TransactionDetails user={user} onTransactionAdded={setUser}/>
      </Stack>
    </CardContent>
  </Card>
)};

export default ManageSpending;