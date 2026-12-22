import {
  Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, IconButton,
  InputAdornment, Stack, TextField, ToggleButton, ToggleButtonGroup, Typography,
  useMediaQuery, useTheme
} from '@mui/material';
import CloseRounded from '@mui/icons-material/CloseRounded';
import ReceiptLongRounded from '@mui/icons-material/ReceiptLongRounded';
import { useEffect, useRef, useState } from 'react';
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
  const [scanning, setScanning] = useState(false);
  const scan = useRef<AbortController | null>(null);
  const picker = useRef<HTMLInputElement>(null);

  useEffect(() => () => scan.current?.abort(), []);

  const readReceipt = async (file: File) => {
    const controller = new AbortController();
    scan.current = controller;
    setScanning(true);
    const timeout = window.setTimeout(() => {
      controller.abort();
      setScanning(false);
      alert.error('הסריקה ארכה זמן רב מדי. נסו שוב או הזינו את הפרטים ידנית');
    }, 90000);
    controller.signal.addEventListener('abort', () => window.clearTimeout(timeout), { once: true });
    try {
      const { scanReceipt } = await import('../../services/receipt');
      const { store, amount, category } = await scanReceipt(file, controller.signal);
      if (controller.signal.aborted) return;
      if (amount) setAmount(amount);
      if (store) setDiscription(store);
      if (category) setCatagory(category);
      if (!amount) alert.warning('הסכום לא זוהה. הזינו אותו ידנית');
      else if (!store) alert.warning('שם העסק לא זוהה. בדקו את הסכום והשלימו את התיאור');
      else if (!category) alert.info('הקטגוריה לא זוהתה. בחרו קטגוריה לפני השמירה');
      else alert.info('בדקו את הסכום, שם העסק והקטגוריה לפני השמירה');
    } catch (error) {
      if (!controller.signal.aborted) {
        console.error('Receipt scan failed', error);
        alert.error('סריקת הקבלה נכשלה. נסו תמונה ברורה יותר או הזינו את הפרטים ידנית');
      }
    } finally {
      window.clearTimeout(timeout);
      if (!controller.signal.aborted) setScanning(false);
    }
  };

  const amountValue = Number(amount);
  const isValid = amountValue > 0;

  const closeDialog = () => {
    scan.current?.abort();
    setScanning(false);
    setCatagory(CATEGORIES[1].name);
    setDiscription('');
    setAmount('');
    setType('expense');
    handleClose();
  };

  const handleSubmit = () => {
    if (!isValid || saving || scanning) return;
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
            disabled={scanning}
            exclusive
            fullWidth
            value={type}
            color={type === 'expense' ? 'error' : 'success'}
            onChange={(_, value: TransactionType | null) => value && setType(value)}
          >
            <ToggleButton value='expense'>הוצאה</ToggleButton>
            <ToggleButton value='income'>הכנסה</ToggleButton>
          </ToggleButtonGroup>

          {type === 'expense' && (
            <Box>
              <Button
                fullWidth
                variant='outlined'
                startIcon={<ReceiptLongRounded />}
                disabled={scanning || saving}
                onClick={() => picker.current?.click()}
              >
                {scanning ? 'סורק קבלה...' : 'סריקת קבלה מתמונה'}
              </Button>
              <input
                ref={picker}
                type='file'
                accept='image/*'
                hidden
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  event.target.value = '';
                  if (file) void readReceipt(file);
                }}
              />
            </Box>
          )}

          <TextField
            label='סכום'
            disabled={scanning}
            type='number'
            value={amount}
            autoFocus
            onChange={(e) => setAmount(e.target.value)}
            inputProps={{ inputMode: 'decimal', min: 0, step: 'any' }}
            InputProps={{ endAdornment: <InputAdornment position='end'>₪</InputAdornment> }}
          />

          <TextField
            label='תיאור'
            disabled={scanning}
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
                      disabled={scanning}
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
        <Button variant='contained' onClick={handleSubmit} disabled={!isValid || saving || scanning}>
          {saving ? 'שומר...' : 'שמירה'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default NewTransactionDialog;
