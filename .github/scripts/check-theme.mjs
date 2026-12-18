#!/usr/bin/env node
// Static checks for the Draft Blocks theme. Node stdlib only.
// Usage: node .github/scripts/check-theme.mjs   (from the theme root)
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const root = process.cwd();
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const exists = (p) => fs.existsSync(path.join(root, p));
const list = (dir, ext) =>
	exists(dir) ? fs.readdirSync(path.join(root, dir)).filter((f) => f.endsWith(ext)).map((f) => `${dir}/${f}`) : [];

// Header keys every project must keep. Values are the project's own.
const HEADER = [
	'Theme Name',
	'Author',
	'Version',
	'Requires at least',
	'Tested up to',
	'Requires PHP',
	'License',
	'Text Domain',
	'Domain Path',
];
// Tags the WordPress.org theme directory accepts (api.wordpress.org/themes/info/1.2/?action=feature_list).
const DIRECTORY_TAGS = [
	'grid-layout', 'one-column', 'two-columns', 'three-columns', 'four-columns', 'left-sidebar', 'right-sidebar',
	'wide-blocks', 'accessibility-ready', 'block-patterns', 'block-styles', 'buddypress', 'custom-background',
	'custom-colors', 'custom-header', 'custom-logo', 'custom-menu', 'editor-style', 'featured-image-header',
	'featured-images', 'flexible-header', 'footer-widgets', 'front-page-post-form', 'full-site-editing',
	'full-width-template', 'microformats', 'post-formats', 'rtl-language-support', 'sticky-post', 'style-variations',
	'template-editing', 'theme-options', 'threaded-comments', 'translation-ready', 'blog', 'e-commerce', 'education',
	'entertainment', 'food-and-drink', 'holiday', 'news', 'photography', 'portfolio',
];
const PALETTE = ['base', 'contrast', 'muted', 'accent', 'subtle'];
const FONT_FAMILIES = ['body', 'mono'];
const FONT_SIZES = ['small', 'medium', 'large', 'x-large', 'xx-large'];
const SPACING = ['20', '30', '40', '50', '60', '70', '80'];
const TEMPLATES = ['index', 'single', 'page', 'archive', 'search', '404', 'page-blank'];
const PARTS = ['header', 'footer'];
const PATTERNS = ['footer', 'hidden-404', 'hidden-blog-heading', 'hidden-no-results', 'hidden-comments', 'hidden-post-meta'];
// What WordPress needs. Templates, parts and patterns a project removes are fine:
// the blocks check catches any reference to one that no longer exists.
const REQUIRED = ['style.css', 'theme.json', 'templates/index.html'];
// The Draft Blocks starter itself ships all of these.
const STARTER_REQUIRED = [
	'functions.php',
	'readme.txt',
	'screenshot.png',
	...TEMPLATES.map((t) => `templates/${t}.html`),
	...PARTS.map((p) => `parts/${p}.html`),
	...PATTERNS.map((p) => `patterns/${p}.php`),
	'languages/draft-blocks.pot',
	'languages/pt_BR.po',
	'languages/pt_BR.mo',
	'README.md',
	'LICENSE',
];
// Only for the Draft Blocks starter repo itself: clones are free to track these.
const STARTER_FORBIDDEN = ['inc', 'img', 'js', 'CLAUDE.md', 'STATE.md', '.claude', 'docs'];

const sameSet = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
const slugs = (arr) => (Array.isArray(arr) ? arr.map((x) => x.slug) : []);

const checks = {
	header() {
		if (!exists('style.css')) return ['style.css missing'];
		const css = read('style.css');
		const errs = [];
		for (const key of HEADER) {
			if (!new RegExp(`^\\s*${key}:\\s*\\S`, 'm').test(css)) errs.push(`missing "${key}"`);
		}
		// The starter is published on WordPress.org, which rejects unknown tags.
		if (/^\s*Theme Name:\s*Draft[ ]Blocks\s*$/m.test(css)) {
			const tags = ((css.match(/^\s*Tags:(.*)$/m) || [])[1] || '').split(',').map((t) => t.trim()).filter(Boolean);
			for (const tag of tags) if (!DIRECTORY_TAGS.includes(tag)) errs.push(`tag not allowed on WordPress.org: ${tag}`);
		}
		return errs;
	},

	'theme-json'() {
		if (!exists('theme.json')) return ['theme.json missing'];
		let j;
		try {
			j = JSON.parse(read('theme.json'));
		} catch (e) {
			return [`invalid JSON: ${e.message}`];
		}
		const errs = [];
		const s = j.settings || {};
		if (j.version !== 3) errs.push(`version is ${j.version}, want 3`);
		if (!sameSet(slugs(s.color?.palette), PALETTE)) errs.push(`palette slugs ${slugs(s.color?.palette)}`);
		if (!sameSet(slugs(s.typography?.fontFamilies), FONT_FAMILIES)) errs.push('font family slugs');
		if (!sameSet(slugs(s.typography?.fontSizes), FONT_SIZES)) errs.push('font size slugs');
		if (!sameSet(slugs(s.spacing?.spacingSizes), SPACING)) errs.push('spacing slugs');
		if (!s.layout?.contentSize) errs.push('layout.contentSize missing');
		if (!s.layout?.wideSize) errs.push('layout.wideSize missing');
		// Every declared part and custom template needs its file.
		for (const part of j.templateParts || []) {
			if (!exists(`parts/${part.name}.html`)) errs.push(`templateParts ${part.name}: no parts/${part.name}.html`);
		}
		for (const tpl of j.customTemplates || []) {
			if (!exists(`templates/${tpl.name}.html`)) errs.push(`customTemplates ${tpl.name}: no templates/${tpl.name}.html`);
		}
		return errs;
	},

	files() {
		const isStarter = exists('style.css') && /^\s*Theme Name:\s*Draft[ ]Blocks\s*$/m.test(read('style.css'));
		const errs = (isStarter ? [...REQUIRED, ...STARTER_REQUIRED] : REQUIRED)
			.filter((f) => !exists(f))
			.map((f) => `missing ${f}`);
		if (!isStarter) return errs;
		// Only tracked files count: local scratch (docs/, .superpowers/) is git-excluded.
		let tracked;
		try {
			tracked = execSync('git ls-files', { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).split('\n');
		} catch {
			return errs; // Not a git checkout (e.g. a ZIP download): nothing tracked to check.
		}
		const bad = STARTER_FORBIDDEN.filter((f) => tracked.some((t) => t === f || t.startsWith(`${f}/`)));
		return errs.concat(bad.map((f) => `must not be tracked: ${f}`));
	},

	blocks() {
		const errs = [];
		const patternSlugs = new Set(
			list('patterns', '.php').map((f) => (read(f).match(/^\s*\*?\s*Slug:\s*(\S+)/m) || [])[1])
		);
		const partSlugs = new Set(list('parts', '.html').map((f) => path.basename(f, '.html')));
		const re = /<!--\s+(\/)?wp:([a-z0-9/-]+)(\s+(\{.*?\}))?\s+(\/)?-->/gs;
		const files = [...list('templates', '.html'), ...list('parts', '.html'), ...list('patterns', '.php')];
		for (const file of files) {
			// Patterns: drop PHP so only block markup is parsed.
			const src = file.endsWith('.php') ? read(file).replace(/<\?php[\s\S]*?\?>/g, '') : read(file);
			const stack = [];
			let m;
			while ((m = re.exec(src))) {
				const [, closing, name, , attrs, selfClosing] = m;
				let parsed = {};
				if (attrs) {
					try {
						parsed = JSON.parse(attrs);
					} catch {
						errs.push(`${file}: bad JSON in wp:${name}`);
					}
				}
				if (name === 'pattern' && !patternSlugs.has(parsed.slug)) errs.push(`${file}: unknown pattern ${parsed.slug}`);
				if (name === 'template-part' && !partSlugs.has(parsed.slug)) errs.push(`${file}: unknown part ${parsed.slug}`);
				if (selfClosing) continue;
				if (closing) {
					const open = stack.pop();
					if (open !== name) errs.push(`${file}: </wp:${name}> closes ${open ?? 'nothing'}`);
				} else stack.push(name);
			}
			if (stack.length) errs.push(`${file}: unclosed ${stack.join(', ')}`);
		}
		return errs;
	},

	patterns() {
		const errs = [];
		for (const file of list('patterns', '.php')) {
			const src = read(file);
			const name = path.basename(file, '.php');
			if (!/^\s*\*?\s*Title:\s*\S/m.test(src)) errs.push(`${file}: no Title`);
			const slug = (src.match(/^\s*\*?\s*Slug:\s*(\S+)/m) || [])[1];
			if (slug !== `draft-blocks/${name}`) errs.push(`${file}: Slug is ${slug}, want draft-blocks/${name}`);
			if (name.startsWith('hidden-') && !/^\s*\*?\s*Inserter:\s*no\b/m.test(src)) errs.push(`${file}: no "Inserter: no"`);
			for (const call of src.matchAll(/\b(?:__|_e|_x|_n|esc_html__|esc_html_e|esc_attr__|esc_attr_e|esc_html_x|esc_attr_x)\(([^;]*?)\)/g)) {
				if (!/'draft-blocks'\s*$/.test(call[1].trim())) errs.push(`${file}: i18n call without 'draft-blocks' domain: ${call[0].slice(0, 60)}`);
			}
			for (const echo of src.matchAll(/(?:\becho\b|<\?=)\s*([^;?]*)/g)) {
				const expr = echo[1].trim();
				if (/\$|\(/.test(expr) && !/^(esc_|wp_kses)/.test(expr)) errs.push(`${file}: unescaped echo: ${expr.slice(0, 60)}`);
			}
		}
		return errs;
	},

	screenshot() {
		if (!exists('screenshot.png')) return []; // Reported by "files" when required.
		const buf = fs.readFileSync(path.join(root, 'screenshot.png'));
		const w = buf.readUInt32BE(16);
		const h = buf.readUInt32BE(20);
		return w === 1200 && h === 900 ? [] : [`screenshot is ${w}x${h}, want 1200x900`];
	},
};

let failed = false;
for (const [name, fn] of Object.entries(checks)) {
	const errs = fn();
	if (errs.length) {
		failed = true;
		console.log(`FAIL ${name}`);
		for (const e of errs) console.log(`  - ${e}`);
	} else console.log(`PASS ${name}`);
}
process.exit(failed ? 1 : 0);
