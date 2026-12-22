import {
  Button, InputAdornment, Link, Stack, Step, StepLabel, Stepper, TextField
} from '@mui/material';
import { FormEvent, useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import AuthLayout from '../AuthLayout';
import { register } from '../../services/auth.service';
import { useAlert } from '../../providers/Alert';

const steps = [
  'פרטים אישיים',
  'יצירת משתמש',
  'יעד כלכלי',
];

const Register = () => {
  const navigate = useNavigate();
  const alert = useAlert();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [balance, setBalance] = useState('0');
  const [budget, setBudget] = useState('0');
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);

  const isLastStep = activeStep === steps.length - 1;
  const canContinue = [
    firstName.trim() !== '',
    username.trim() !== '' && password !== '' && email.trim() !== '',
    true,
  ][activeStep];

  const handleRegister = () => {
    setLoading(true);
    register(username, email, password, firstName, lastName, Number(balance), Number(budget)).then(
      () => {
        alert.success('נרשמתם בהצלחה! אפשר להתחבר');
        navigate('/');
      },
      (error) => {
        setLoading(false);
        const resMessage =
          (error.response &&
            error.response.data &&
            error.response.data.message) ||
          error.message ||
          error.toString();
        alert.error(resMessage);
      }
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!canContinue) return;
    if (isLastStep) handleRegister();
    else setActiveStep(activeStep + 1);
  };

  const shekel = { endAdornment: <InputAdornment position='end'>₪</InputAdornment> };

  return (
    <AuthLayout title='הרשמה'>
      <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 3 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Stack component='form' spacing={2} onSubmit={handleSubmit}>
        {activeStep === 0 && (
          <>
            <TextField label='שם' value={firstName} autoComplete='given-name'
              onChange={(e) => setFirstName(e.target.value)} />
            <TextField label='שם משפחה' value={lastName} autoComplete='family-name'
              onChange={(e) => setLastName(e.target.value)} />
          </>
        )}
        {activeStep === 1 && (
          <>
            <TextField label='מייל' type='email' value={email} autoComplete='email'
              onChange={(e) => setEmail(e.target.value)} />
            <TextField label='שם משתמש' value={username} autoComplete='username'
              onChange={(e) => setUsername(e.target.value)} />
            <TextField label='סיסמה' type='password' value={password} autoComplete='new-password'
              onChange={(e) => setPassword(e.target.value)} />
          </>
        )}
        {activeStep === 2 && (
          <>
            <TextField label='מאזן בסיסי בשקלים' type='number' value={balance} InputProps={shekel}
              inputProps={{ inputMode: 'numeric' }} onChange={(e) => setBalance(e.target.value)} />
            <TextField label='תקציב חודשי' type='number' value={budget} InputProps={shekel}
              inputProps={{ inputMode: 'numeric', min: 0 }} onChange={(e) => setBudget(e.target.value)} />
          </>
        )}

        <Stack direction='row' spacing={1.5} sx={{ pt: 1 }}>
          {activeStep > 0 && (
            <Button variant='outlined' size='large' fullWidth onClick={() => setActiveStep(activeStep - 1)}>
              חזרה
            </Button>
          )}
          <Button type='submit' variant='contained' size='large' fullWidth disabled={!canContinue || loading}>
            {isLastStep ? 'סיום' : 'הבא'}
          </Button>
        </Stack>
        <Link component={RouterLink} to='/' color='secondary' textAlign='center' underline='hover'>
          כבר יש לכם משתמש? התחברו
        </Link>
      </Stack>
    </AuthLayout>
  );
};

export default Register;
