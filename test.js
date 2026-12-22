import { test } from 'node:test';
import assert from 'node:assert/strict';
import { nairaToWords, numberToWords } from './index.js';

test('numberToWords: small numbers', () => {
  assert.equal(numberToWords(0), 'zero');
  assert.equal(numberToWords(7), 'seven');
  assert.equal(numberToWords(15), 'fifteen');
  assert.equal(numberToWords(42), 'forty-two');
  assert.equal(numberToWords(100), 'one hundred');
  assert.equal(numberToWords(101), 'one hundred and one');
  assert.equal(numberToWords(999), 'nine hundred and ninety-nine');
});

test('numberToWords: thousands and up', () => {
  assert.equal(numberToWords(1000), 'one thousand');
  assert.equal(numberToWords(1005), 'one thousand and five');
  assert.equal(numberToWords(1250), 'one thousand two hundred and fifty');
  assert.equal(numberToWords(2_000_050), 'two million and fifty');
  assert.equal(numberToWords(1_000_000_001), 'one billion and one');
  assert.equal(
    numberToWords(123_456_789),
    'one hundred and twenty-three million four hundred and fifty-six thousand seven hundred and eighty-nine',
  );
  assert.equal(numberToWords(5n * 10n ** 12n), 'five trillion');
});

test('numberToWords: negatives and range', () => {
  assert.equal(numberToWords(-3), 'minus three');
  assert.equal(
    numberToWords(10n ** 15n - 1n),
    'nine hundred and ninety-nine trillion nine hundred and ninety-nine billion nine hundred and ninety-nine million nine hundred and ninety-nine thousand nine hundred and ninety-nine',
  );
  assert.throws(() => numberToWords(10n ** 15n), RangeError);
});

test('nairaToWords: naira and kobo', () => {
  assert.equal(nairaToWords(0), 'Zero naira');
  assert.equal(nairaToWords(1), 'One naira');
  assert.equal(nairaToWords(1250.5), 'One thousand two hundred and fifty naira and fifty kobo');
  assert.equal(nairaToWords(0.75), 'Seventy-five kobo');
  assert.equal(nairaToWords(5000), 'Five thousand naira');
});

test('nairaToWords: string input with symbols and commas', () => {
  assert.equal(nairaToWords('₦1,250.50'), 'One thousand two hundred and fifty naira and fifty kobo');
  assert.equal(nairaToWords('NGN 2,000'), 'Two thousand naira');
  assert.equal(nairaToWords('.5'), 'Fifty kobo');
  assert.equal(nairaToWords(1250n), 'One thousand two hundred and fifty naira');
});

test('nairaToWords: rounds to the nearest kobo', () => {
  assert.equal(nairaToWords('10.005'), 'Ten naira and one kobo');
  assert.equal(nairaToWords('10.004'), 'Ten naira');
  assert.equal(nairaToWords('9.999'), 'Ten naira');
  assert.equal(nairaToWords(0.1 + 0.2), 'Thirty kobo');
});

test('nairaToWords: options', () => {
  assert.equal(
    nairaToWords(1250.5, { case: 'title', only: true }),
    'One Thousand Two Hundred and Fifty Naira and Fifty Kobo Only',
  );
  assert.equal(nairaToWords(20, { case: 'upper' }), 'TWENTY NAIRA');
  assert.equal(nairaToWords(20, { case: 'lower' }), 'twenty naira');
  assert.equal(nairaToWords(-20), 'Minus twenty naira');
  assert.equal(nairaToWords('-0.00'), 'Zero naira');
});

test('nairaToWords: bad input', () => {
  assert.throws(() => nairaToWords('abc'), TypeError);
  assert.throws(() => nairaToWords(''), TypeError);
  assert.throws(() => nairaToWords(NaN), TypeError);
  assert.throws(() => nairaToWords(null), TypeError);
  assert.throws(() => nairaToWords(1, { case: 'shouty' }), TypeError);
});
