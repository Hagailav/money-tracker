import {
  Box, Button, Fab, Grid, useMediaQuery, useTheme
} from '@mui/material';
import AddRounded from '@mui/icons-material/AddRounded';
import { useState } from 'react';
import TransactionDetails from './TransactionsDetails';
import MonthSpending from './MonthSpending';
import NewTransactionDialog from './NewTransactionDialog';
import PageHeader from '../../components/PageHeader';
import { currentMonthLabel } from '../../common/finance';
import { BOTTOM_NAV_HEIGHT } from '../navItems';
import * as AuthService from '../../services/auth.service';
import IUser from '../../types/user.type';

const ManageSpending = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<IUser>(AuthService.getCurrentUser());

  return (
    <>
      <PageHeader
        title='ניהול הוצאות והכנסות'
        subtitle={currentMonthLabel()}
        action={!isMobile && (
          <Button variant='contained' startIcon={<AddRounded />} onClick={() => setOpen(true)}>
            הוספת טרנזקציה
          </Button>
        )}
      />
      <Grid container spacing={{ xs: 2, md: 3 }}>
        <Grid item xs={12} md={5}>
          <MonthSpending user={user} />
        </Grid>
        <Grid item xs={12} md={7}>
          <TransactionDetails user={user} />
        </Grid>
      </Grid>

      {isMobile && (
        <>
          <Box sx={{ height: 72 }} />
          <Fab
          color='primary'
          aria-label='הוספת טרנזקציה'
          onClick={() => setOpen(true)}
          sx={{
            position: 'fixed',
            insetInlineEnd: 20,
            bottom: `calc(${BOTTOM_NAV_HEIGHT + 16}px + env(safe-area-inset-bottom))`,
          }}
        >
          <AddRounded />
        </Fab>
        </>
      )}

      <NewTransactionDialog
        open={open}
        handleClose={() => setOpen(false)}
        onSaved={() => setUser(AuthService.getCurrentUser())}
      />
    </>
  );
};

export default ManageSpending;
