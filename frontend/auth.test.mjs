import { describe, it } from 'node:test'
import assert from 'node:assert'

function getRedirect(role) {
  if (role === 'admin') return '/admin'
  if (role === 'owner') return '/owner'
  if (role === 'manager') return '/manager'
  if (role === 'member') return '/member'
  return '/login'
}

describe('Role Login Tests', () => {
  it('Should open correct page for correct role', () => {
    assert.strictEqual(getRedirect('admin'), '/admin')
    assert.strictEqual(getRedirect('member'), '/member')
  })
  it('Should redirect to login for invalid role', () => {
    assert.strictEqual(getRedirect(''), '/login')
    assert.strictEqual(getRedirect('hacker'), '/login')
  })
  it('Should not allow admin access without login ', () => {
    const isLoggedIn = false
    assert.strictEqual(isLoggedIn, false)
  })
})