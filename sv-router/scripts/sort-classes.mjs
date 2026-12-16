// Sorts Tailwind classes in .svelte files using the official sorting
// algorithm (@herb-tools/tailwind-class-sorter, same as prettier-plugin-tailwindcss).
// Usage: node scripts/sort-classes.mjs [--check]
import { TailwindClassSorter } from '@herb-tools/tailwind-class-sorter';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const check = process.argv.includes('--check');
const root = new URL('../src', import.meta.url).pathname;

function* walk(dir) {
	for (const entry of readdirSync(dir)) {
		const p = join(dir, entry);
		if (statSync(p).isDirectory()) yield* walk(p);
		else if (p.endsWith('.svelte')) yield p;
	}
}

const sorter = await TailwindClassSorter.fromConfig({
	tailwindStylesheet: new URL('../src/app.css', import.meta.url).pathname
});

// Matches static class attributes: class="..." and class={'...'} / class={`...`} without ${}
const classAttr = /class=(?:"([^"]*)"|\{'([^']*)'\}|\{`([^`]*)`\})/g;

let changed = 0;
for (const file of walk(root)) {
	const src = readFileSync(file, 'utf8');
	const out = src.replace(classAttr, (m, dq, sq, tpl) => {
		const value = dq ?? sq ?? tpl;
		if (tpl !== undefined && tpl.includes('${')) return m;
		const sorted = sorter.sortClasses(value);
		if (sorted === value) return m;
		const open = dq !== undefined ? '"' : sq !== undefined ? '{\'' : '{`';
		const close = dq !== undefined ? '"' : sq !== undefined ? '\'}' : '`}';
		return `class=${open}${sorted}${close}`;
	});
	if (out !== src) {
		changed++;
		if (!check) writeFileSync(file, out);
		console.log(`${check ? '[would sort] ' : ''}${file}`);
	}
}
console.log(
	check ? `${changed} file(s) need class sorting` : `sorted classes in ${changed} file(s)`
);
if (check && changed > 0) process.exit(1);
