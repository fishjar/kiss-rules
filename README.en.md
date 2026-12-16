# kiss-rules

Ingest and generate subscription rules for [KISS-Translator](https://github.com/fishjar/kiss-translator).

If you need rules for a non-included site, please submit [issues](https://github.com/fishjar/kiss-webfixer/issues/new/choose)。

## Subscription address

- [Global] https://fishjar.github.io/kiss-rules/kiss-rules.json
- [On] https://fishjar.github.io/kiss-rules/kiss-rules-on.json
- [Off] https://fishjar.github.io/kiss-rules/kiss-rules-off.json

## Why is some text still untranslated after a rule update?

For example, if posts on X translate but the body of an X Article does not:

1. Update the subscription and reload the article. For v2 rules, search the [default subscription](https://fishjar.github.io/kiss-rules/kiss-rules_v2.json) for `https://x.com/` to find the latest `selector`.
2. Open the site rule editor and check **Target element selector**. If you have a personal rule, back it up and compare it with the subscription rule. Check whether the selectors match the article paragraphs.
3. Use **Pick element** to select a paragraph and **Show translation** to preview the result. Check for missing or duplicate translations before saving.
