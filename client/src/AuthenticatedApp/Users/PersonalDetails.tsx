import {
  Avatar, Button, Card, CardContent, InputAdornment, Stack, TextField, Typography
} from '@mui/material';
import { useState } from 'react';
import IUser from '../../types/user.type';
import { update } from '../../services/auth.service';
import { useAlert } from '../../providers/Alert';

interface PersonalDetailsProps {
  user: IUser;
  onSaved?: () => void;
}

const PersonalDetails = ({ user, onSaved }: PersonalDetailsProps) => {
  const alert = useAlert();
  const [email, setEmail] = useState(user.email);
  const [budget, setBudget] = useState(String(user.budget ?? ''));
  const [saving, setSaving] = useState(false);

  const saveUser = () => {
    setSaving(true);
    update(user.username, email, Number(budget))
      .then(() => {
        alert.success('הפרטים עודכנו');
        onSaved?.();
      })
      .catch(() => alert.error('עדכון הפרטים נכשל'))
      .finally(() => setSaving(false));
  };

  const initials = `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`;

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
        <Stack direction='row' spacing={2} alignItems='center' sx={{ mb: 3 }}>
          <Avatar sx={{ width: 64, height: 64, bgcolor: 'primary.main', fontSize: 24, fontWeight: 600 }}>
            {initials}
          </Avatar>
          <div>
            <Typography variant='h6'>{`${user.firstName} ${user.lastName}`}</Typography>
            <Typography variant='body2' color='text.secondary'>{`@${user.username}`}</Typography>
          </div>
        </Stack>

        <Stack
          component='form'
          spacing={2}
          onSubmit={(e) => { e.preventDefault(); saveUser(); }}
        >
          <TextField
            value={email}
            label='מייל'
            type='email'
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            value={budget}
            label='תקציב חודשי בשקלים'
            type='number'
            inputProps={{ inputMode: 'numeric', min: 0 }}
            InputProps={{ endAdornment: <InputAdornment position='end'>₪</InputAdornment> }}
            onChange={(e) => setBudget(e.target.value)}
          />
          <Button type='submit' variant='contained' size='large' disabled={saving}>
            {saving ? 'שומר...' : 'עריכת פרטים'}
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default PersonalDetails;
