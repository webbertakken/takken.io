import { describe, expect, it } from 'vitest'
import { holdsALinkInALink } from './holdsALinkInALink'

describe('holdsALinkInALink', () => {
  it.each([
    ['a link within a link', '<a href="#one"><a>two</a></a>'],
    ['one deeper down', '<a href="#one"><em><a href="/two">two</a></em></a>'],
    ['one written in capitals', '<A href="#one"><a href="/two">two</a></A>'],
    ['one after a tag in an attribute', '<div title="</a>"></div><a><a>two</a></a>'],
    ['one after a closing tag too many', '</a><a><a>two</a></a>'],
    ['one after a slash that HTML ignores', '<a href="#one" /><a href="#two">two</a>'],
    [
      'one in the HTML that a drawing holds',
      '<svg><foreignObject><a href="#one" /><a href="#two">two</a></foreignObject></svg>',
    ],
  ])('finds %s', (_, html) => {
    expect(holdsALinkInALink(html)).toBe(true)
  })

  it.each([
    ['links side by side', '<a href="#one">one</a><a href="#two">two</a>'],
    [
      'a link of a drawing that closes itself',
      '<svg><a href="#one" /></svg><a href="#two">two</a>',
    ],
    ['a tag in an attribute', '<a title="<a>">one</a>'],
    ['tags that only begin alike', '<a href="#one"><abbr>one</abbr><aside>two</aside></a>'],
    ['tags in a script', '<a href="#one"><script>"<a>"</script></a>'],
    ['tags in a comment', '<a href="#one"><!-- <a> --></a>'],
  ])('passes %s', (_, html) => {
    expect(holdsALinkInALink(html)).toBe(false)
  })
})
