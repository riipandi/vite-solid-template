import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render, waitFor } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, test, vi } from 'vitest'
import IconCheck from '~icons/keyline-icons/check'
import { Avatar, Image } from './image'

const picture = (fill: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="30"><rect width="40" height="30" fill="${fill}"/></svg>`
  )}`
const broken = 'data:image/png;base64,AAAA'

describe('Image Component', () => {
  test('renders a picture with its alt text and sizes it from units, a length, or a ratio', () => {
    const { getByRole } = render(() => (
      <Image src={picture('red')} alt='Louvre pyramid' width={20} aspectRatio={2} />
    ))
    const image = getByRole('img', { name: 'Louvre pyramid' })

    expect(image).toHaveAttribute('src', picture('red'))
    expect(getComputedStyle(image).width).toBe('80px')
    expect(getComputedStyle(image).aspectRatio).toContain('2')
  })

  test('is presentational without alt text and does not leak its props', () => {
    const { container } = render(() => (
      <Image src={picture('blue')} borderRadius='large' displayMode='contain' />
    ))
    const image = container.querySelector('img')!

    expect(image).toHaveAttribute('role', 'presentation')
    for (const attribute of ['borderRadius', 'displayMode', 'fallback']) {
      expect(image).not.toHaveAttribute(attribute)
    }
    expect(getComputedStyle(image).objectFit).toBe('scale-down')
  })

  test('swaps to a fallback element when the picture fails, and tries again for a new src', async () => {
    const onError = vi.fn()
    const { artifact } = await captureArtifact(
      async () => {
        const [src, setSrc] = createSignal(broken)
        const { container, getByText } = render(() => (
          <Image src={src()} alt='Hogwarts' onError={onError} fallback={<span>No portrait</span>} />
        ))

        await waitFor(() => expect(getByText('No portrait')).toBeInTheDocument())
        expect(onError).toHaveBeenCalledTimes(1)

        setSrc(picture('green'))
        flush()
        expect(container.querySelector('img')).toHaveAttribute('src', picture('green'))
      },
      { scenario: 'image-fallback' }
    )

    expectNoDiagnostics(artifact)
  })

  test('uses a string fallback as a replacement picture and draws an empty panel for true', async () => {
    const { container } = render(() => (
      <>
        <Image src={broken} alt='Gringotts' fallback={picture('orange')} />
        <Image alt='Missing' fallback />
      </>
    ))

    await waitFor(() =>
      expect(container.querySelector('img')).toHaveAttribute('src', picture('orange'))
    )
    expect(container.querySelectorAll('div')).toHaveLength(1)
  })
})

describe('Avatar Component', () => {
  test('shows initials, then the picture once it has loaded', async () => {
    const { container, getByText } = render(() => (
      <Avatar src={picture('purple')} alt='Sophie Neveu' initials='SN' />
    ))

    expect(getByText('SN')).toBeInTheDocument()
    await waitFor(() =>
      expect(container.querySelector('img')).toHaveAttribute('alt', 'Sophie Neveu')
    )
    expect(container.querySelector('[data-loaded]')).not.toBeNull()
  })

  test('keeps the initials when the picture fails, and shows a glyph without initials', async () => {
    const { getByText, container } = render(() => (
      <>
        <Avatar src={broken} initials='HP' />
        <Avatar icon={IconCheck} color='positive' variant='faded' />
      </>
    ))

    await waitFor(() => expect(getByText('HP')).toBeInTheDocument())
    expect(container.querySelector('img')).toBeNull()
    expect(container.querySelector('svg')).not.toBeNull()
  })

  test('sizes in units and rounds a squared avatar by its size', () => {
    const { getByText } = render(() => (
      <>
        <Avatar initials='A' size={6} />
        <Avatar initials='B' size={6} squared />
        <Avatar initials='C' size={24} squared />
      </>
    ))
    const root = (text: string) => getByText(text).parentElement!

    expect(root('A').getBoundingClientRect().width).toBe(24)
    expect(getComputedStyle(root('A')).borderTopLeftRadius).toBe('9999px')
    expect(getComputedStyle(root('B')).borderTopLeftRadius).toBe('4px')
    expect(getComputedStyle(root('C')).borderTopLeftRadius).toBe('10px')
    expect(root('A')).not.toHaveAttribute('squared')
  })
})
