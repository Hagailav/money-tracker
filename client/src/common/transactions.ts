import moment from 'moment';
import ITransaction from '../types/transaction.type';
import IUser from '../types/user.type';

export const DEFAULT_CATEGORY = 'שונות';

// Users stored by older logins may hold transaction ids instead of full objects
export const getTransactions = (user?: IUser | null): ITransaction[] =>
  (user?.transactions ?? []).filter((t): t is ITransaction => !!t && typeof t === 'object');

export const sumAmounts = (transactions: ITransaction[]) =>
  transactions.reduce((sum, t) => sum + (Number(t.amount) || 0), 0);

export const isExpense = (t: ITransaction) => t.type === 'expense';
export const isIncome = (t: ITransaction) => t.type === 'income';

export const totals = (transactions: ITransaction[]) => ({
  income: sumAmounts(transactions.filter(isIncome)),
  expense: sumAmounts(transactions.filter(isExpense)),
});

export const inMonth = (t: ITransaction, month: moment.Moment) =>
  moment(t.date).isSame(month, 'month');

export const expensesByCategory = (transactions: ITransaction[]) =>
  transactions.filter(isExpense).reduce<Record<string, number>>((acc, t) => {
    const category = String(t.catagory || DEFAULT_CATEGORY);
    acc[category] = (acc[category] ?? 0) + (Number(t.amount) || 0);
    return acc;
  }, {});

export const monthlyTotals = (transactions: ITransaction[], monthsBack: number) =>
  Array.from({ length: monthsBack }, (_, i) => {
    const month = moment().subtract(monthsBack - 1 - i, 'months');
    return {
      label: month.format('MMM'),
      ...totals(transactions.filter(t => inMonth(t, month))),
    };
  });
