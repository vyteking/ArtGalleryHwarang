# Legal document templates

These are **example** Terms of Use and Privacy Policy texts for anyone running an instance of this app.
They are **not legal advice** and are not tied to any country. What your documents must say depends on
where you host the site, where your users are, and what data you collect.

## Using them

1. Copy a template into the app:

   ```
   docs/legal-templates/terms/en.json    →  src/about/documents/terms/en.json
   docs/legal-templates/privacy/en.json  →  src/about/documents/privacy/en.json
   ```

2. Replace every placeholder in square brackets: `[Service name]`, `[Operator name]`, `[contact email]`,
   `[address]`, `[jurisdiction]`, `[retention period]`, `[log retention period]`, `[minimum age]`.
3. Check every statement against what your deployment actually does (for example how passwords are stored,
   which logs are kept and for how long), and adapt the text to the law that applies to you.
   Have it reviewed by someone qualified.
4. Set `last_updated` (yyyy-MM-dd) to the date you publish it.

Translations go next to the English file, named after the locale file in `src/locale/localetextfiles`,
for example `src/about/documents/terms/ko.json`. A missing translation falls back to the language
(`ko-Hanj` → `ko`) and then to English.

Files in `src/about/documents/*/` are ignored by git, so each operator's documents stay out of the repository.
When a document has no file at all, its sidebar link is hidden and its page says that the operator has not
published it.

## File format

```json
{
    "last_updated": "2026-12-08",
    "intro": ["Paragraph", { "list": ["Bullet", "Bullet"] }],
    "sections": [
        { "heading": "Section title", "body": ["Paragraph", { "list": ["Bullet"] }] }
    ]
}
```
