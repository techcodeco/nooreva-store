import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const [dashboard, shell, css] = await Promise.all([
  read('../src/components/admin/admin-dashboard.tsx'),
  read('../src/components/admin/admin-shell.tsx'),
  read('../src/app/globals.css'),
]);

function blockFor(period) {
  const start = dashboard.indexOf(`  ${period}: {`);
  assert.notEqual(start, -1, `Missing ${period} dashboard data`);
  const next = dashboard.indexOf('  },', start);
  return dashboard.slice(start, next === -1 ? dashboard.length : next);
}

test('dashboard periods use 7 daily, 6 five-day, 6 fifteen-day and 12 monthly chart bars', () => {
  for (const token of ["week: {", "month: {", "quarter: {", "year: {", "هفته گذشته", "ماه گذشته", "سه ماه گذشته", "سال گذشته", "setPeriod(value as DashboardPeriod)", "data.traffic.map", "data.visitors", "data.pageViews", "data.orders", "data.revenue"]) {
    assert.ok(dashboard.includes(token), `Missing dashboard period feature: ${token}`);
  }
  assert.match(dashboard, /CustomSelect className="admin-dashboard-period-select"/);
  assert.equal((blockFor('week').match(/\{ fa:/g) ?? []).length, 7, 'week should show one bar per day');
  assert.equal((blockFor('month').match(/\{ fa:/g) ?? []).length, 6, 'month should show six five-day bars');
  assert.equal((blockFor('quarter').match(/\{ fa:/g) ?? []).length, 6, 'quarter should show six fifteen-day bars');
  assert.equal((blockFor('year').match(/\{ fa:/g) ?? []).length, 12, 'year should show one bar per month');
  assert.match(blockFor('month'), /روز ۱–۵/);
  assert.match(blockFor('quarter'), /روز ۱–۱۵/);
  for (const period of ['week', 'month', 'quarter', 'year']) {
    const values = [...blockFor(period).matchAll(/visitors:\s*(\d+)/g)].map((match) => Number(match[1]));
    const [total, ...buckets] = values;
    assert.equal(buckets.reduce((sum, value) => sum + value, 0), total, `${period} chart buckets should add up to its visitor KPI`);
  }
});

test('admin top bar offers locale switch and the shared theme control', () => {
  assert.match(shell, /admin-language-switch/);
  assert.match(shell, /\$\{alternateLocale\}\$\{currentPath\}/);
  assert.ok(shell.includes('<ThemeToggle locale={locale}/>'));
  assert.match(css, /\.admin-language-switch/);
  assert.match(css, /\.admin-top-actions \.theme-toggle/);
});
