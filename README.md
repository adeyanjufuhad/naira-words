# naira-words

Turn naira amounts into words for receipts, invoices and cheques. No dependencies.

```js
import { nairaToWords } from 'naira-words';

nairaToWords(1250.5);
// "One thousand two hundred and fifty naira and fifty kobo"

nairaToWords('₦2,000,050', { case: 'title', only: true });
// "Two Million and Fifty Naira Only"
```

## Input

Takes a number, a bigint or a string. Strings can include `₦`, `NGN`, commas and spaces, so you can pass a formatted amount straight from your UI.

Kobo is rounded half up to two decimal places (`"10.005"` → ten naira and one kobo). Pass strings when exact cents matter, since JavaScript numbers can't hold every decimal exactly.

Amounts up to 999 trillion naira are supported.

## Options

| Option | Values | Default |
| --- | --- | --- |
| `case` | `sentence`, `title`, `upper`, `lower` | `sentence` |
| `only` | add "only" at the end, as on cheques | `false` |

## Also exported

`numberToWords(n)` spells out any whole number in British/Nigerian English, with "and" where it's said out loud:

```js
numberToWords(1005); // "one thousand and five"
```

## Command line

```sh
npx naira-words 1250.50 --case=title --only
# One Thousand Two Hundred and Fifty Naira and Fifty Kobo Only
```

## Tests

```sh
npm test
```

## License

MIT
