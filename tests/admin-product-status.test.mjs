import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const [table, editor, css] = await Promise.all([
  read('../src/components/admin/products-table.tsx'),
  read('../src/components/admin/product-editor.tsx'),
  read('../src/app/globals.css'),
]);

test('product table shows order-style status pills and requires confirmation before committing a change', () => {
  assert.match(table, /className=\{`admin-status-select status-\$\{product\.status\}`\} menuMinWidth=\{152\}/);
  assert.match(table, /setPendingStatusChange\(\{ productId: product\.id, productTitle: product\.title\[locale\], status: nextStatus \}\)/);
  assert.match(table, /role="alertdialog"/);
  assert.match(table, /dispatch\(productStatusChanged\(\{ id: pendingStatusChange\.productId, status: pendingStatusChange\.status \}\)\)/);
  assert.match(table, /setPendingStatusChange\(null\)/);
  assert.doesNotMatch(table, /onChange=\{\(value\) => dispatch\(productStatusChanged/);
  assert.match(css, /\.admin-status-select\.status-published \.custom-select-trigger[^\n]*color:#27845e/);
  assert.match(css, /\.admin-status-select\.status-draft \.custom-select-trigger[^\n]*color:#477bb4/);
  assert.match(css, /\.admin-status-select\.status-out-of-stock \.custom-select-trigger[^\n]*color:#b84b4b/);
  assert.match(css, /\.admin-status-select \.custom-select-chevron \{ display:none; \}/);
});

test('product edit page allows status selection with confirmation and saves the confirmed status', () => {
  assert.match(editor, /const \[status, setStatus\] = useState<Product\['status'\]>\(existing\?\.status \?\? 'draft'\)/);
  assert.match(editor, /setPendingStatus\(nextStatus\)/);
  assert.match(editor, /onClick=\{\(\) => \{ setStatus\(pendingStatus\); setPendingStatus\(null\); \}\}/);
  assert.match(editor, /status: publish \? 'published' : \(existing \? status : 'draft'\)/);
  assert.match(editor, /className=\{`admin-status-select status-\$\{status\}`\} menuMinWidth=\{152\}/);
  assert.match(editor, /product-status-editor/);
  assert.match(editor, /ذخیره تغییرات/);
});


test('custom status menus keep a readable minimum width and align to the trigger edge in RTL', async () => {
  const select = await read('../src/components/ui/custom-select.tsx');
  assert.match(select, /menuMinWidth\?: number/);
  assert.match(select, /Math\.max\(rect\.width, menuMinWidth\)/);
  assert.match(select, /direction === 'rtl' \? rect\.right - width : rect\.left/);
  assert.match(select, /width,\s*maxHeight,\s*direction,/);
});
