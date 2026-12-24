import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatTime, isOpen, restaurantStatus } from './hours.ts';

const tz = 'Asia/Beirut';
const day = { opens: '13:00', closes: '23:45' };
// Beirut is UTC+2 in December and UTC+3 in July.
const winter = (time: string) => new Date(`2026-12-23T${time}:00+02:00`);
const summer = (time: string) => new Date(`2026-07-23T${time}:00+03:00`);

test('opens and closes on the minute, winter and summer', () => {
  for (const at of [winter, summer]) {
    assert.equal(isOpen(day, at('12:59'), tz), false);
    assert.equal(isOpen(day, at('13:00'), tz), true);
    assert.equal(isOpen(day, at('23:44'), tz), true);
    assert.equal(isOpen(day, at('23:45'), tz), false);
    assert.equal(isOpen(day, at('00:10'), tz), false);
  }
});

test('handles closing after midnight', () => {
  const late = { opens: '13:00', closes: '01:00' };
  assert.equal(isOpen(late, winter('00:30'), tz), true);
  assert.equal(isOpen(late, winter('01:00'), tz), false);
});

test('writes times the way people say them', () => {
  assert.deepEqual(['13:00', '23:45', '00:30', '12:00'].map(formatTime), ['1:00 PM', '11:45 PM', '12:30 AM', '12:00 PM']);
});

test('one line when hours match, branch names when they differ', () => {
  const same = ['Hamra', 'Antelias'].map((name) => ({ name, ...day }));
  assert.equal(restaurantStatus(same, winter('20:00'), tz).text, 'Open now, until 11:45 PM');
  assert.equal(restaurantStatus(same, winter('09:00'), tz).text, 'Closed, opens at 1:00 PM');
  const differ = [
    { name: 'Hamra', ...day },
    { name: 'Antelias', opens: '13:00', closes: '23:00' },
  ];
  assert.equal(restaurantStatus(differ, winter('23:10'), tz).text, 'Open now in Hamra');
  assert.equal(restaurantStatus(differ, winter('20:00'), tz).text, 'All branches open now');
});
