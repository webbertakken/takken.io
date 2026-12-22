import { describe, expect, it } from 'vitest'
import { renderWithProviders, screen, within } from '../../../test/test-utils'
import { chapters } from '../chapters'
import BookSpread from './BookSpread'

const renderSpread = () => renderWithProviders(<BookSpread chapters={chapters} />)

describe('BookSpread', () => {
  it('opens with a greeting and a portrait', () => {
    renderSpread()

    expect(screen.getByRole('heading', { level: 1, name: "Hi, I'm Webber." })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /Portrait of Webber/ })).toBeInTheDocument()
  })

  it('tells how the work comes about, in order', () => {
    renderSpread()

    const steps = within(screen.getByRole('list', { name: 'How I work' })).getAllByRole('listitem')

    expect(steps.map((step) => step.textContent)).toEqual([
      'Curiosity',
      'Essence',
      'Simplification',
      'Interaction',
    ])
  })

  it('invites corrections by email', () => {
    renderSpread()

    expect(screen.getByRole('link', { name: 'tell me' })).toHaveAttribute(
      'href',
      'mailto:webber@takken.io',
    )
  })

  it('lists every chapter of the contents', () => {
    renderSpread()

    const contents = screen.getByRole('navigation', { name: 'Contents' })
    const titles = within(contents)
      .getAllByRole('heading', { level: 2 })
      .map((heading) => heading.textContent)

    expect(titles).toEqual(['Things I made', 'Things I drew', 'Things I wrote', 'Things I learned'])
  })

  it('says what each project is', () => {
    renderSpread()

    const docs = screen.getByRole('link', { name: /docs\.nu/ }).closest('li') as HTMLElement

    expect(within(docs).getByText('write and draw together')).toBeInTheDocument()
  })

  it('shows a drawing as a picture that leads to it', () => {
    renderSpread()

    const drawing = screen.getByRole('link', { name: 'Iceberg of disconnect' })

    expect(drawing).toHaveAttribute('href', '/notes/visuals#iceberg-of-disconnect')
    expect(drawing.querySelector('img')).toHaveAttribute('width')
    expect(drawing.querySelector('img')).toHaveAttribute('height')
  })

  it('opens projects in a new tab and says so to screen readers', () => {
    renderSpread()

    const citymap = screen.getByRole('link', { name: /^citymap ?\(opens in a new tab\)$/ })

    expect(citymap).toHaveAttribute('href', 'https://webbertakken.github.io/citymap/')
    expect(citymap).toHaveAttribute('target', '_blank')
  })

  it('keeps site pages in the same tab', () => {
    renderSpread()

    const tools = screen.getByRole('link', { name: 'Tools' })

    expect(tools).toHaveAttribute('href', '/tools')
    expect(tools).not.toHaveAttribute('target')
  })

  it('links to everywhere else Webber can be found', () => {
    renderSpread()

    const elsewhere = within(screen.getByRole('list', { name: 'Elsewhere' }))

    expect(elsewhere.getAllByRole('link')).toHaveLength(6)
    expect(elsewhere.getByRole('link', { name: 'Email' })).not.toHaveAttribute('target')
    expect(elsewhere.getByRole('link', { name: 'GitHub' })).toHaveAttribute('target', '_blank')
  })
})
