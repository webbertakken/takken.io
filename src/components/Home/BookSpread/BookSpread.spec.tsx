import { fireEvent } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Visits } from '../../../domain/visits/Visits'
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

  it('counts which product is opened, and no other link', () => {
    const event = vi.spyOn(Visits, 'event')
    renderSpread()

    fireEvent.click(screen.getByRole('link', { name: /^Minis\.gg/ }))
    fireEvent.click(screen.getByRole('link', { name: 'Tools' }))

    expect(event.mock.calls).toEqual([['product', 'opened', 'minis']])
  })

  it('tells how Webber learns, in order', () => {
    renderSpread()

    const steps = within(screen.getByRole('list', { name: 'My usual process:' })).getAllByRole(
      'listitem',
    )

    expect(steps.map((step) => step.textContent)).toEqual([
      'Exploring',
      'Building',
      'Simplifying',
      'Sharing',
    ])
  })

  it('draws its arrows along one circle', () => {
    const { container } = renderSpread()

    const arcs = [...container.querySelectorAll('[data-circle] path[d*="A"]')].map((path) =>
      (path.getAttribute('d') as string).match(/-?[\d.]+/g)?.map(Number),
    ) as number[][]

    expect(arcs).toHaveLength(4)
    for (const [startX, startY, radius, , , , , endX, endY] of arcs) {
      expect(Math.hypot(startX, startY)).toBeCloseTo(radius, 0)
      expect(Math.hypot(endX, endY)).toBeCloseTo(radius, 0)
    }
  })

  it('invites input right above the ways to send it', () => {
    renderSpread()

    const invitation = screen.getByText(/feel free to contact me/)

    expect(invitation.closest('article')?.nextElementSibling).toBe(
      screen.getByRole('list', { name: 'Elsewhere' }),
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
    expect(elsewhere.getByRole('link', { name: 'Email' })).toHaveAttribute(
      'href',
      'mailto:webber@takken.io',
    )
    expect(elsewhere.getByRole('link', { name: 'Email' })).not.toHaveAttribute('target')
    expect(elsewhere.getByRole('link', { name: 'GitHub' })).toHaveAttribute('target', '_blank')
  })

  it('uses only characters its handwriting holds', () => {
    const { container } = renderSpread()

    expect(container.textContent).toMatch(/^[ -~]+$/)
  })
})
