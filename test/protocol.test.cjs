const assert = require('node:assert/strict');
const { test } = require('node:test');
const { MessageType, buildFrame, buildReadRequestFrame } = require('../src/protocol.js');

test('accepts a body that fills the one-byte length field', () => {
  const payload = new Uint8Array(250);
  const frame = buildFrame(1, MessageType.READ, 0, payload);
  assert.equal(frame[1], 255);
  assert.equal(frame.length, frame[1] + 2);
});

test('rejects a body that would wrap the one-byte length field', () => {
  const payload = new Uint8Array(251);
  assert.throws(() => buildFrame(1, MessageType.READ, 0, payload), RangeError);
});

test('wraps the read sequence without changing the message type', () => {
  const seq = [14, 15, 16, 17];
  assert.deepEqual(seq.map(value => buildReadRequestFrame(1, value)[6]), [14, 15, 0, 1]);
});
