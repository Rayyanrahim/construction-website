import test from 'node:test'
import assert from 'node:assert/strict'
import { fieldError } from './contactRules.js'
import { validate } from '../../server/contact.js'

const good = { name: 'Test Customer', phone: '(305) 555-0123', email: 'customer@example.com', zip: '33101', message: 'AC stopped.' }

test('accepts a properly filled form', () => {
  for (const [key, value] of Object.entries(good)) assert.equal(fieldError(key, value), '', key)
  for (const phone of ['3055550123', '305-555-0123', '305.555.0123', '+1 (305) 555-0123', '1 305 555 0123']) assert.equal(fieldError('phone', phone), '', phone)
  assert.equal(fieldError('zip', '33101-1234'), '')
  assert.equal(fieldError('name', '  José  '), '')
})

test('asks for every field that is left empty', () => {
  for (const key of Object.keys(good)) {
    assert.notEqual(fieldError(key, ''), '', key)
    assert.notEqual(fieldError(key, '   '), '', key)
    assert.notEqual(fieldError(key, undefined), '', key)
  }
})

test('rejects values that are filled in wrongly', () => {
  const bad = {
    name: ['a', '12345', '--'],
    phone: ['abc', '12345', '305-555-012', '305-555-01234', '2 305 555 0123', 'call 3055550123'],
    email: ['nope', 'a@b', 'a b@c.com', 'a@b.com,c@d.com', '@b.com'],
    zip: ['12', '1234a', '123456', '33101-12', 'abcde'],
  }
  for (const [key, values] of Object.entries(bad)) {
    for (const value of values) assert.notEqual(fieldError(key, value), '', key + ': ' + value)
  }
})

test('leaves the optional fields alone', () => {
  assert.equal(fieldError('service', ''), '')
  assert.equal(fieldError('property', ''), '')
})

test('never passes a form that the server would refuse', () => {
  assert.ok(validate(good).data)
  for (const change of [{ name: ' ' }, { phone: '' }, { email: 'nope' }, { email: 'a@b.com,c@d.com' }, { zip: '12' }, { message: ' ' }]) {
    const form = { ...good, ...change }
    assert.ok(validate(form).error, JSON.stringify(change))
    assert.ok(Object.keys(form).some(key => fieldError(key, form[key])), JSON.stringify(change))
  }
})
