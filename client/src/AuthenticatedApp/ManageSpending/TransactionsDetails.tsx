import { Stack, Button, TableContainer, Typography, TableBody, TableRow, TableCell, Table } from "@mui/material";
import moment from "moment";
import { useState } from "react";
import IUser from "../../types/user.type";
import NewTransactionDialog from "./NewTransactionDialog";
import { getTransactions } from "../../common/transactions";

interface TransactionDetailsProps{
  user: IUser;
  onTransactionAdded: (user: IUser) => void;
}

const TransactionDetails = ({user, onTransactionAdded} : TransactionDetailsProps) => {
  const [open, setOpen] = useState(false);
  const transactions = [...getTransactions(user)].reverse();


  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
  <Stack direction='column' sx={{width: '500px', alignItems: 'space-around'}}>
    <Stack direction='row' justifyContent='space-between' sx={{mb: '10px'}}>
      <Typography variant='subtitle1'>
        פירוט טרנזקציות חודשי
      </Typography>
      <Button variant='contained' sx={{backgroundColor: '#F87373', color: 'white'}} onClick={handleClickOpen}>
        הוספת טרנזקציה
      </Button>
    </Stack>
    <TableContainer sx={{ height: '300px' }}>
    <Table sx={{ height: "max-content" }}>
      <TableBody>
        {transactions.map(({_id, date, catagory, amount, type}) => 
        <TableRow key={_id}>
          <TableCell>{moment(date).calendar()}</TableCell>
          <TableCell>{catagory}</TableCell>
          {type === 'income' ? <TableCell sx={{color: 'green', fontWeight: 'bold'}}>{amount}+</TableCell> : <TableCell sx={{color: 'red', fontWeight: 'bold'}}>{amount}-</TableCell>}
        </TableRow>)}
      </TableBody>
    </Table>
    </TableContainer>
    <NewTransactionDialog open={open} handleClose={handleClose} onTransactionAdded={onTransactionAdded}></NewTransactionDialog>
  </Stack>
)};

export default TransactionDetails;