// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { visitorAddress } from './_visitorAddress'

const from = (caller: string, visitor?: string) =>
  visitorAddress(
    new Headers({ 'x-real-ip': caller, ...(visitor && { 'cf-connecting-ip': visitor }) }),
  )

describe('visitorAddress', () => {
  it.each([
    ['172.71.12.9', '192.0.2.7'],
    ['2a06:98c0:3600::1', '2001:db8::7'],
  ])('believes what Cloudflare says, at %s', (caller, visitor) => {
    expect(from(caller, visitor)).toBe(visitor)
  })

  it('does not believe anybody else', () => {
    expect(from('198.51.100.4', '192.0.2.7')).toBe('198.51.100.4')
    expect(from('2001:db8::4', '192.0.2.7')).toBe('2001:db8::4')
  })

  it('takes the caller when Cloudflare says nothing', () => {
    expect(from('172.71.12.9')).toBe('172.71.12.9')
  })

  it('has nothing without Vercel', () => {
    expect(visitorAddress(new Headers({ 'cf-connecting-ip': '192.0.2.7' }))).toBe('')
  })
})
