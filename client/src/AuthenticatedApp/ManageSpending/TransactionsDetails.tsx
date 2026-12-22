import {
  alpha, Avatar, Card, CardContent, List, ListItem, ListItemAvatar, ListItemText, Stack, Typography
} from '@mui/material';
import ReceiptLongRounded from '@mui/icons-material/ReceiptLongRounded';
import { formatDate, formatMoney } from '../../common/finance';
import { getCategory, INCOME_CATEGORY } from '../../common/categories';
import IUser from '../../types/user.type';
import ITransaction from '../../types/transaction.type';

const TransactionItem = ({ transaction }: { transaction: ITransaction }) => {
  const isIncome = transaction.type === 'income';
  const category = isIncome ? INCOME_CATEGORY : getCategory(transaction.catagory);
  const { Icon } = category;

  return (
    <ListItem sx={{ borderRadius: 3, '&:hover': { bgcolor: 'action.hover' } }}>
      <ListItemAvatar>
        <Avatar sx={{ bgcolor: alpha(category.color, 0.15), color: category.color }}>
          <Icon />
        </Avatar>
      </ListItemAvatar>
      <ListItemText
        primary={String(transaction.discription || category.name)}
        secondary={`${category.name} · ${formatDate(transaction.date)}`}
        primaryTypographyProps={{ noWrap: true, fontWeight: 500 }}
        sx={{ minWidth: 0, textAlign: 'start' }}
      />
      <Typography
        sx={{ fontWeight: 700, flexShrink: 0, marginInlineStart: '8px' }}
        color={isIncome ? 'success.main' : 'error.main'}
        dir='ltr'
      >
        {`${isIncome ? '+' : '-'}${formatMoney(Number(transaction.amount))}`}
      </Typography>
    </ListItem>
  );
};

const EmptyState = () => (
  <Stack alignItems='center' spacing={1} sx={{ py: 6, color: 'text.secondary' }}>
    <ReceiptLongRounded sx={{ fontSize: 48, opacity: 0.5 }} />
    <Typography sx={{ fontWeight: 600 }}>עוד אין טרנזקציות</Typography>
    <Typography variant='body2'>הוסיפו את הטרנזקציה הראשונה שלכם</Typography>
  </Stack>
);

const TransactionDetails = ({ user }: { user: IUser }) => {
  const transactions = [...user.transactions].sort((a, b) => Number(b.date) - Number(a.date));

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent sx={{ p: { xs: 2, md: 3 }, pb: { xs: 1, md: 1 } }}>
        <Typography variant='subtitle1' sx={{ fontWeight: 600, px: 1 }}>
          פירוט טרנזקציות
        </Typography>
      </CardContent>
      {transactions.length === 0 ? <EmptyState /> : (
        <List sx={{ px: 1, pb: 1, maxHeight: { md: 460 }, overflowY: 'auto' }}>
          {transactions.map((t) => <TransactionItem key={t._id} transaction={t} />)}
        </List>
      )}
    </Card>
  );
};

export default TransactionDetails;
