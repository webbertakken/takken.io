import { describe, expect, it } from 'vitest'
import { senderOf, senders } from './cameFrom'

const from = (referrer: string) => senderOf(referrer, 'takken.io')

describe('who sent somebody here', () => {
  it('is known by the end of an address', () => {
    expect(
      [
        'https://www.google.com/',
        'https://www.google.co.uk/',
        'https://gemini.google.com/app',
        'https://www.bing.com/search?q=dive',
        'https://github.com/webbertakken',
        'https://old.reddit.com/r/diving',
        'https://t.co/abc',
        'https://chatgpt.com/',
        'android-app://com.google.android.googlequicksearchbox/',
      ].map(from),
    ).toEqual([
      'Google',
      'Google',
      'Gemini',
      'Bing',
      'GitHub',
      'Reddit',
      'X',
      'ChatGPT',
      'Another site',
    ])
  })

  it('is another site when nobody knows it, and never by its address', () => {
    expect(from('https://a-blog-about-diving.example/post')).toBe('Another site')
    expect(from('https://notgoogle.example/')).toBe('Another site')
    expect(from('https://mygithub.com/')).toBe('Another site')
  })

  it('is nobody that says so without an address', () => {
    expect(from('')).toBe('No site that says so')
  })

  it('is not told of somebody who was here already', () => {
    expect(from('https://takken.io/tools/')).toBeNull()
  })

  it('has every answer once', () => {
    expect(new Set(senders).size).toBe(senders.length)
    expect(senders).toEqual(expect.arrayContaining(['Google', 'Another site']))
  })
})
