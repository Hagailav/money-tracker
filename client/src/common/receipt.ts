const totalLabel = /(?:\b(?:grand\s+total|total(?:\s+due)?|amount\s+(?:due|paid))\b|סה\s*["״'׳”]?\s*כ|סך\s*הכל|לתשלום|שולם)/i;
const partial = /sub\s*-?\s*total|before|discount|change|tax|vat|לפני|ביניים|הנח[הת]|עודף|מע["״]?מ|חיסכון/i;
const metadata = /receipt|invoice|thank you|welcome|cashier|date|phone|tel\b|קבלה|חשבונית|ברוכים הבאים|תודה|תאריך|טלפון|קופאי|עוסק|ח\.?\s*פ\.?\s*\d|רחוב|סניף/i;

const categoryKeywords = [
  { name: 'דלק', pattern: /דלק|תדלוק|בנזין|סולר|\b(?:fuel|gasoline|diesel|petrol|gas station)\b/i },
  { name: 'אוכל', pattern: /מיני\s*מרקט|סופר\s*מרקט|מכולת|שופרסל|רמי לוי|מסעדה|מאפייה|קפה|פיצה|חלב|לחם|גבינה|\b(?:supermarket|minimarket|grocery|groceries|restaurant|cafe|coffee|bakery|pizza|milk|bread|cheese)\b/i },
  { name: 'ביגוד', pattern: /ביגוד|בגדים|אופנה|נעליים|חולצ[הת]|מכנסיים|שמלה|\b(?:zara|h&m|clothing|fashion|shirts?|jeans|shoes?|dress)\b/i },
  { name: 'תרבות', pattern: /קולנוע|סינמה|תיאטרון|מוזיאון|הופעה|קונצרט|\b(?:cinema|theater|theatre|museum|concert|movie)\b/i },
  { name: 'שונות', pattern: /בית מרקחת|סופר[\s-]?פארם|אלקטרוניקה|\b(?:pharmacy|electronics|hardware)\b/i },
];

function suggestCategory(text: string) {
  const matches = categoryKeywords.filter(({ pattern }) => pattern.test(text));
  return matches.length === 1 ? matches[0].name : undefined;
}

function readAmount(line: string) {
  const numbers = line.match(/\d+(?:[.,]\d{3})*[.,]\d{2}(?!\d)|\d+/g);
  if (numbers?.length !== 1 || /[%\-\/]/.test(line)) return;
  const value = Number(numbers[0].replace(/[.,](?=\d{3}[.,])/g, '').replace(',', '.'));
  if (value > 0 && Number.isFinite(value)) return value.toFixed(2);
}

export function parseReceipt(text: string) {
  const lines = text.replace(/[\u200e\u200f]/g, '').split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  const footer = lines.slice(-4).map(line => line.match(/^תודה ולהתראות\s+(.+)$/)?.[1])
    .find(name => name && /[א-תa-z]{2}/i.test(name) && !metadata.test(name) && !/\d/.test(name));
  const store = footer ?? lines.slice(0, 5).find(line =>
    /[a-zא-ת]{2}/i.test(line) && !/\d{3}|[.,]\d{2}|@|www\./i.test(line)
    && !metadata.test(line) && !totalLabel.test(line) && !partial.test(line)
  );

  let amount: string | undefined;
  for (const [index, line] of lines.entries()) {
    if (!totalLabel.test(line)) continue;
    // A discount may share the total row, on either side in RTL output.
    const withoutDiscount = line.replace(/(?:-\d+[.,]\d{2}|\d+[.,]\d{2}-)/g, '');
    const total = withoutDiscount === line ? line : withoutDiscount.replace(/הנחה|discount/gi, '');
    if (partial.test(total)) continue;
    const next = lines[index + 1];
    const price = !/\d/.test(line) && next && /^[\d.,\s₪$€]+$/.test(next) ? next : total;
    const value = readAmount(price);
    if (value) {
      amount = value;
      if (/לתשלום|grand\s+total|amount\s+due/i.test(line)) break;
    }
  }
  const category = suggestCategory(store ?? '') ?? suggestCategory(lines.join('\n'));
  return { store, amount, category };
}
