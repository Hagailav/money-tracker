import moment from 'moment';
import IUser from '../types/user.type';
import ITransaction from '../types/transaction.type';

const transactionMoment = (t: ITransaction) => moment(t.date, 'x');

export const isThisYear = (t: ITransaction) => transactionMoment(t).year() === moment().year();

export const isThisMonth = (t: ITransaction) =>
  isThisYear(t) && transactionMoment(t).month() === moment().month();

export const transactionMonth = (t: ITransaction) => transactionMoment(t).month();

export const formatDate = (date: string) => moment(date, 'x').format('DD/MM/YYYY');

// Wrapped in an LTR isolate so "1,234₪" renders the same inside Hebrew (RTL) text.
export const formatMoney = (amount: number) =>
  `\u2066${Math.round(amount).toLocaleString('he-IL')}₪\u2069`;

export const monthExpenses = (user: IUser) =>
  user.transactions
    .filter((t) => t.type === 'expense' && isThisMonth(t))
    .reduce((sum, t) => sum + Number(t.amount), 0);

export const totals = (user: IUser) => {
  const income = user.transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0);
  const expense = user.transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  return { income, expense, balance: Number(user.balance) + income - expense };
};

export const currentMonthLabel = () =>
  new Date().toLocaleDateString('he-IL', { month: 'long', year: 'numeric' });
