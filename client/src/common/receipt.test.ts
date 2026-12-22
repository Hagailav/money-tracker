import { parseReceipt } from './receipt';

it.each([
  ['מינימרקט העיר\nחלב 6.50', 'אוכל'],
  ['City Center\nDiesel 150.00', 'דלק'],
  ['ZARA\nJeans 120.00', 'ביגוד'],
  ['סינמה סיטי\nקפה 12.00', 'תרבות'],
  ['City Pharmacy\nTotal 50.00', 'שונות'],
  ['City Center\nMilk 5.00\nShirt 20.00', undefined],
  ['Unknown Store\nTotal 50.00', undefined],
])('suggests a category only for a clear merchant or item match: %s', (text, expected) => {
  expect(parseReceipt(text).category).toBe(expected);
});

it('reads Hebrew totals with currency before the label and skips tax', () => {
  expect(parseReceipt('חשבונית מס\nשוק העיר\nמע"מ 12.00\n₪ 1,234.50 סה״כ לתשלום\nעודף 5.50'))
    .toEqual({ store: 'שוק העיר', amount: '1234.50' });
});

it('uses a separate total line rather than the subtotal, cash or change', () => {
  expect(parseReceipt('Green Market\nSub Total 24.00\nTOTAL\n26,50 €\nCash 50.00\nChange 23.50'))
    .toEqual({ store: 'Green Market', amount: '26.50' });
});

it('does not guess from dates, subtotals or ambiguous prices', () => {
  expect(parseReceipt('Receipt\n12/12/26\nSubtotal 10.00\nTotal 10.00 20.00'))
    .toEqual({ store: undefined, amount: undefined });
});

it('accepts a colon between the total and price', () => {
  expect(parseReceipt('סה"כ לתשלום: ₪ 42.90').amount).toBe('42.90');
});

it('reads the merchant footer and separates a negative discount from the RTL total', () => {
  expect(parseReceipt('Bad OCR\n60.50 סה"כ לשלום: -0.05\nעודף 80.50\nתודה ולהתראות חנות העיר'))
    .toEqual({ store: 'חנות העיר', amount: '60.50' });
});
