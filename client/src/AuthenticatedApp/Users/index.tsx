import { Grid } from '@mui/material';
import { useState } from 'react';
import PersonalDetails from './PersonalDetails';
import BalanceDetails from './BalanceDetails';
import PageHeader from '../../components/PageHeader';
import * as AuthService from '../../services/auth.service';
import IUser from '../../types/user.type';

const Users = () => {
  const [user, setUser] = useState<IUser>(AuthService.getCurrentUser());

  return (
    <>
      <PageHeader title='פרטי משתמש' />
      <Grid container spacing={{ xs: 2, md: 3 }}>
        <Grid item xs={12} md={6}>
          <PersonalDetails user={user} onSaved={() => setUser(AuthService.getCurrentUser())} />
        </Grid>
        <Grid item xs={12} md={6}>
          <BalanceDetails user={user} />
        </Grid>
      </Grid>
    </>
  );
};

export default Users;
