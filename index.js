const ONES = [
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
  'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen',
  'seventeen', 'eighteen', 'nineteen',
];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const SCALES = ['', 'thousand', 'million', 'billion', 'trillion'];
const MAX = 10n ** 15n - 1n; // 999 trillion and change

function below100(n) {
  if (n < 20) return ONES[n];
  const t = TENS[Math.floor(n / 10)];
  return n % 10 ? `${t}-${ONES[n % 10]}` : t;
}

function below1000(n) {
  const h = Math.floor(n / 100);
  const rest = n % 100;
  if (!h) return below100(rest);
  return rest ? `${ONES[h]} hundred and ${below100(rest)}` : `${ONES[h]} hundred`;
}

/**
 * Spell out a whole number in British/Nigerian English.
 * numberToWords(1005) -> "one thousand and five"
 */
export function numberToWords(value) {
  let n = typeof value === 'bigint' ? value : BigInt(value);
  if (n < 0n) return `minus ${numberToWords(-n)}`;
  if (n === 0n) return 'zero';
  if (n > MAX) throw new RangeError('Number is too large (max 999,999,999,999,999)');

  const groups = [];
  while (n > 0n) {
    groups.push(Number(n % 1000n));
    n /= 1000n;
  }

  const parts = [];
  for (let i = groups.length - 1; i >= 0; i--) {
    const g = groups[i];
    if (!g) continue;
    // "one thousand and five": a trailing group under 100 gets "and"
    const words = below1000(g);
    if (i === 0 && g < 100 && parts.length) parts.push(`and ${words}`);
    else parts.push(SCALES[i] ? `${words} ${SCALES[i]}` : words);
  }
  return parts.join(' ');
}

function parseAmount(amount) {
  let s;
  if (typeof amount === 'number') {
    if (!Number.isFinite(amount)) throw new TypeError('Amount must be a finite number');
    s = amount.toFixed(2);
  } else if (typeof amount === 'bigint') {
    s = amount.toString();
  } else if (typeof amount === 'string') {
    s = amount.replace(/[₦,\s]/g, '').replace(/^NGN/i, '');
  } else {
    throw new TypeError('Amount must be a number, bigint or string');
  }

  const m = /^(-)?(\d*)(?:\.(\d*))?$/.exec(s);
  if (!m || (!m[2] && !m[3])) throw new TypeError(`Not a valid amount: ${amount}`);

  const negative = Boolean(m[1]);
  let naira = BigInt(m[2] || '0');
  const decimals = (m[3] || '').padEnd(3, '0');
  let kobo = Number(decimals.slice(0, 2));
  if (Number(decimals[2]) >= 5) kobo += 1; // round half up to the nearest kobo
  if (kobo === 100) {
    naira += 1n;
    kobo = 0;
  }
  return { negative, naira, kobo };
}

function applyCase(text, mode) {
  switch (mode) {
    case 'lower':
      return text;
    case 'upper':
      return text.toUpperCase();
    case 'title':
      return text.replace(/[a-z]+/g, (w) => (w === 'and' ? w : w[0].toUpperCase() + w.slice(1)));
    case 'sentence':
      return text[0].toUpperCase() + text.slice(1);
    default:
      throw new TypeError(`Unknown case option: ${mode}`);
  }
}

/**
 * Turn a naira amount into words, e.g. for receipts, invoices and cheques.
 * nairaToWords(1250.5) -> "One thousand two hundred and fifty naira and fifty kobo"
 *
 * @param {number|string|bigint} amount  e.g. 1250.5, "₦1,250.50", 1250n
 * @param {{ case?: 'sentence'|'title'|'upper'|'lower', only?: boolean }} [options]
 */
export function nairaToWords(amount, options = {}) {
  const { case: mode = 'sentence', only = false } = options;
  const { negative, naira, kobo } = parseAmount(amount);

  const parts = [];
  if (naira > 0n || kobo === 0) parts.push(`${numberToWords(naira)} naira`);
  if (kobo > 0) parts.push(`${numberToWords(kobo)} kobo`);

  let text = parts.join(' and ');
  if (negative && (naira > 0n || kobo > 0)) text = `minus ${text}`;
  if (only) text += ' only';
  return applyCase(text, mode);
}

export default nairaToWords;
