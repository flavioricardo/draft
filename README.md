# Draft Blocks

A minimal block theme starter for WordPress. Clone it, rename it, set your design tokens in `theme.json` and build your project on top.

No build step, no Node modules, no jQuery, no CDN, no required plugins. Core blocks only.

On WordPress.org the theme is published as Draft&nbsp;Blocks, because the name Draft was already taken there. This repository keeps its old name, `draft`. Delete this paragraph in your own theme.

## Requirements

- WordPress 7.2 or later
- PHP 7.4 or later

## Start a project from Draft Blocks

1. Clone the repo into `wp-content/themes/` under your project's slug (`acme` below):

   ```
   git clone https://github.com/flavioricardo/draft.git acme
   cd acme
   rm -rf .git && git init
   ```

2. Replace the slug and the name. They appear in the theme header, pattern slugs (`draft-blocks/...`), template references, the text domain, PHP function prefixes and the translation files. PHP function names cannot contain hyphens, so the `draft_blocks_` prefix gets its own replacement first (for a slug like `acme-co`, use `acme_co_`):

   ```
   grep -rlI --exclude-dir=.git -e draft-blocks -e draft_blocks -e Draft_Blocks -e "Draft Blocks" . | xargs perl -pi -e 's/draft_blocks_/acme_/g; s/draft-blocks/acme/g; s/Draft_Blocks/Acme/g; s/Draft Blocks/Acme/g'
   mv languages/draft-blocks.pot languages/acme.pot
   ```

   `perl -pi` works the same on Linux, macOS and Git Bash. The binary `languages/pt_BR.mo` is skipped, so rebuild it afterwards with `wp i18n make-mo languages`. Then update `Theme URI`, `Author`, `Author URI` and `Description` in `style.css`, and `Contributors`, the description, the changelog and the copyright in `readme.txt`.

3. Set your design in `theme.json`: colors, fonts, font sizes, spacing and layout widths. Keep the slugs (`base`, `contrast`, `muted`, `accent`, `subtle`, `small` to `xx-large`, `20` to `80`) and change the values, so templates and patterns keep working.

4. Replace `screenshot.png` (1200×900) with your own.

## Preview locally

With Node installed, [WordPress Playground](https://wordpress.github.io/wordpress-playground/) runs WordPress with the theme and the theme unit test content, no Docker or PHP needed:

```
npx @wp-playground/cli@latest server --mount-dir . /wordpress/wp-content/themes/draft-blocks --blueprint=.github/playground/blueprint.json
```

In Git Bash on Windows, prefix the command with `MSYS_NO_PATHCONV=1`.

## Checks

`node .github/scripts/check-theme.mjs` checks the theme header, `theme.json` tokens, required files, block markup nesting, pattern slugs and escaping, and the screenshot size. CI runs it plus `php -l` on every push and pull request. The `.github` folder lives in the [GitHub repository](https://github.com/flavioricardo/draft) and is left out of the theme zip.

## Structure

```
style.css          theme header + small base CSS for raw HTML content
theme.json         design tokens and global styles
functions.php      loads style.css; adds a "Comments are closed." notice
templates/         index, single, page, archive, search, 404, page-blank
parts/             header, footer
patterns/          user-facing strings live here, so they can be translated
languages/         draft-blocks.pot, pt_BR
```

`page-blank` is a custom template (named "Blank") with content only, no header or footer, for landing pages.

## Notes

- Text in `.html` templates cannot be translated. Put any new user-facing string in a pattern under `patterns/` and reference it with `<!-- wp:pattern {"slug":"draft-blocks/..."} /-->`.
- After changing strings, regenerate the translation files with WP-CLI: `wp i18n make-pot . languages/draft-blocks.pot --exclude=.github`, update `languages/pt_BR.po`, then `wp i18n make-mo languages`.
- The blog index heading is the fixed text "Blog" (`patterns/hidden-blog-heading.php`). Change it if the posts page has another name.
- Once a template part (like the footer) is edited in the Site Editor, its content is saved to the database. From then on the footer's year and language stay as they were when it was saved.

## Draft 1.x

Draft 2.0 is a rewrite. The classic Bootstrap 4 theme is kept at tag [`v1.0.0`](https://github.com/flavioricardo/draft/tree/v1.0.0). It is no longer maintained: it required a plugin that WordPress.org closed for a security issue.

## License

[GNU General Public License v2 or later](LICENSE)
