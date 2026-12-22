import {
  Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, IconButton,
  InputAdornment, Stack, TextField, ToggleButton, ToggleButtonGroup, Typography,
  useMediaQuery, useTheme
} from '@mui/material';
import CloseRounded from '@mui/icons-material/CloseRounded';
import { useState } from 'react';
import { addTransaction } from '../../services/user.service';
import * as AuthService from '../../services/auth.service';
import { CATEGORIES } from '../../common/categories';
import { useAlert } from '../../providers/Alert';

interface NewTransactionDialogProps {
  open: boolean;
  handleClose: () => void;
  onSaved?: () => void;
}

type TransactionType = 'expense' | 'income';

const NewTransactionDialog = ({ open, handleClose, onSaved }: NewTransactionDialogProps) => {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const alert = useAlert();
  const [catagory, setCatagory] = useState(CATEGORIES[1].name);
  const [discription, setDiscription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<TransactionType>('expense');
  const [saving, setSaving] = useState(false);

  const amountValue = Number(amount);
  const isValid = amountValue > 0;

  const closeDialog = () => {
    setCatagory(CATEGORIES[1].name);
    setDiscription('');
    setAmount('');
    setType('expense');
    handleClose();
  };

  const handleSubmit = () => {
    if (!isValid || saving) return;
    const user = AuthService.getCurrentUser();
    setSaving(true);
    addTransaction(amountValue, Date.now().toString(), discription, catagory, type, user.id)
      .then(() => {
        alert.success('הטרנזקציה נשמרה');
        onSaved?.();
        closeDialog();
      })
      .catch(() => alert.error('שמירת הטרנזקציה נכשלה, נסו שוב'))
      .finally(() => setSaving(false));
  };

  return (
    <Dialog open={open} onClose={closeDialog} fullScreen={fullScreen} fullWidth maxWidth='xs'>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        הוספת טרנזקציה
        <IconButton onClick={closeDialog} aria-label='סגירה' edge='end'>
          <CloseRounded />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <Stack
          component='form'
          spacing={2.5}
          sx={{ pt: 1 }}
          onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}
        >
          <ToggleButtonGroup
            exclusive
            fullWidth
            value={type}
            color={type === 'expense' ? 'error' : 'success'}
            onChange={(_, value: TransactionType | null) => value && setType(value)}
          >
            <ToggleButton value='expense'>הוצאה</ToggleButton>
            <ToggleButton value='income'>הכנסה</ToggleButton>
          </ToggleButtonGroup>

          <TextField
            label='סכום'
            type='number'
            value={amount}
            autoFocus
            onChange={(e) => setAmount(e.target.value)}
            inputProps={{ inputMode: 'decimal', min: 0, step: 'any' }}
            InputProps={{ endAdornment: <InputAdornment position='end'>₪</InputAdornment> }}
          />

          <TextField
            label='תיאור'
            value={discription}
            onChange={(e) => setDiscription(e.target.value)}
          />

          {type === 'expense' && (
            <Box>
              <Typography variant='body2' color='text.secondary' sx={{ mb: 1 }}>
                קטגוריה
              </Typography>
              <Stack direction='row' flexWrap='wrap' gap={1}>
                {CATEGORIES.map(({ name, Icon }) => {
                  const selected = catagory === name;
                  return (
                    <Chip
                      key={name}
                      label={name}
                      icon={<Icon />}
                      onClick={() => setCatagory(name)}
                      color={selected ? 'primary' : 'default'}
                      variant={selected ? 'filled' : 'outlined'}
                    />
                  );
                })}
              </Stack>
            </Box>
          )}
          <button type='submit' hidden aria-hidden />
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button color='inherit' onClick={closeDialog}>
          ביטול
        </Button>
        <Button variant='contained' onClick={handleSubmit} disabled={!isValid || saving}>
          {saving ? 'שומר...' : 'שמירה'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default NewTransactionDialog;
