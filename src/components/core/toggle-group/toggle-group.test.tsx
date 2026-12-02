import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import IconStar from '~icons/keyline-icons/star'
import { Button } from '../button'
import { ToggleGroup } from './toggle-group'

function Houses(props: { orientation?: 'horizontal' | 'vertical' }) {
  return (
    <ToggleGroup
      aria-label='Hogwarts houses'
      defaultValue='hufflepuff'
      orientation={props.orientation ?? 'horizontal'}
    >
      <ToggleGroup.Item value='gryffindor'>Gryffindor</ToggleGroup.Item>
      <ToggleGroup.Item value='hufflepuff'>Hufflepuff</ToggleGroup.Item>
      <ToggleGroup.Item value='ravenclaw'>Ravenclaw</ToggleGroup.Item>
    </ToggleGroup>
  )
}

describe('ToggleGroup Component', () => {
  test('is a labelled group of toggle buttons that leaks no visual prop', () => {
    const { getByRole, getAllByRole } = render(() => (
      <ToggleGroup aria-label='Houses' size='large' variant='ghost' color='primary'>
        <ToggleGroup.Item value='a'>Gryffindor</ToggleGroup.Item>
        <ToggleGroup.Item value='b' icon={IconStar} aria-label='Starred' />
      </ToggleGroup>
    ))
    const group = getByRole('group', { name: 'Houses' })

    for (const attribute of ['size', 'variant', 'color']) {
      expect(group).not.toHaveAttribute(attribute)
      for (const button of getAllByRole('button')) expect(button).not.toHaveAttribute(attribute)
    }
    expect(getAllByRole('button')).toHaveLength(2)
    expect(getAllByRole('button')[0]).toHaveAttribute('aria-pressed', 'false')
  })

  test('single selection presses one item at a time and reports the value', async () => {
    const onChange = vi.fn()
    const { artifact } = await captureArtifact(
      async () => {
        const { getByRole } = render(() => (
          <ToggleGroup defaultValue='hufflepuff' onChange={onChange} aria-label='Houses'>
            <ToggleGroup.Item value='gryffindor'>Gryffindor</ToggleGroup.Item>
            <ToggleGroup.Item value='hufflepuff'>Hufflepuff</ToggleGroup.Item>
          </ToggleGroup>
        ))

        expect(getByRole('button', { name: 'Hufflepuff' })).toHaveAttribute('aria-pressed', 'true')
        await userEvent.click(getByRole('button', { name: 'Gryffindor' }))
        expect(onChange).toHaveBeenLastCalledWith('gryffindor')
        expect(getByRole('button', { name: 'Gryffindor' })).toHaveAttribute('aria-pressed', 'true')
        expect(getByRole('button', { name: 'Hufflepuff' })).toHaveAttribute('aria-pressed', 'false')
      },
      { scenario: 'toggle-group-single' }
    )

    expectNoDiagnostics(artifact)
  })

  test('multiple selection keeps every pressed item and reports a list', async () => {
    const onChange = vi.fn()
    const { getByRole } = render(() => (
      <ToggleGroup multiple defaultValue={['b']} onChange={onChange} aria-label='Houses'>
        <ToggleGroup.Item value='a'>Gryffindor</ToggleGroup.Item>
        <ToggleGroup.Item value='b'>Hufflepuff</ToggleGroup.Item>
      </ToggleGroup>
    ))

    await userEvent.click(getByRole('button', { name: 'Gryffindor' }))

    expect(onChange).toHaveBeenLastCalledWith(expect.arrayContaining(['a', 'b']))
    expect(getByRole('button', { name: 'Gryffindor' })).toHaveAttribute('aria-pressed', 'true')
    expect(getByRole('button', { name: 'Hufflepuff' })).toHaveAttribute('aria-pressed', 'true')
  })

  test('the group is one tab stop and the arrow keys, Home, End, Space, and Enter work', async () => {
    const { getByRole } = render(() => (
      <>
        <Houses />
        <Button>After</Button>
      </>
    ))

    await userEvent.tab()
    expect(getByRole('button', { name: 'Hufflepuff' })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    expect(getByRole('button', { name: 'Ravenclaw' })).toHaveFocus()
    await userEvent.keyboard('{Home}')
    expect(getByRole('button', { name: 'Gryffindor' })).toHaveFocus()
    await userEvent.keyboard('{End}')
    expect(getByRole('button', { name: 'Ravenclaw' })).toHaveFocus()
    await userEvent.keyboard(' ')
    expect(getByRole('button', { name: 'Ravenclaw' })).toHaveAttribute('aria-pressed', 'true')
    await userEvent.keyboard('{ArrowLeft}{Enter}')
    expect(getByRole('button', { name: 'Hufflepuff' })).toHaveAttribute('aria-pressed', 'true')
    await userEvent.tab()
    expect(getByRole('button', { name: 'After' })).toHaveFocus()
  })

  test('a vertical group uses the up and down arrows', async () => {
    const { getByRole } = render(() => <Houses orientation='vertical' />)

    await userEvent.tab()
    await userEvent.keyboard('{ArrowDown}')

    expect(getByRole('button', { name: 'Ravenclaw' })).toHaveFocus()
    expect(getByRole('group')).toHaveAttribute('data-orientation', 'vertical')
  })

  test('a disabled item is skipped and a disabled group cannot be pressed', async () => {
    const { getByRole } = render(() => (
      <>
        <ToggleGroup aria-label='One' defaultValue='a'>
          <ToggleGroup.Item value='a'>Alpha</ToggleGroup.Item>
          <ToggleGroup.Item value='b' disabled>
            Sealed
          </ToggleGroup.Item>
          <ToggleGroup.Item value='c'>Gamma</ToggleGroup.Item>
        </ToggleGroup>
        <ToggleGroup aria-label='Two' disabled>
          <ToggleGroup.Item value='x'>Off</ToggleGroup.Item>
        </ToggleGroup>
      </>
    ))

    await userEvent.tab()
    await userEvent.keyboard('{ArrowRight}')

    expect(getByRole('button', { name: 'Gamma' })).toHaveFocus()
    expect(getByRole('button', { name: 'Off' })).toBeDisabled()
  })

  test('a controlled value shows without a diagnostic', async () => {
    const onChange = vi.fn()
    const { artifact } = await captureArtifact(
      async () => {
        const [value, setValue] = createSignal<string | null>('a')
        const { getByRole } = render(() => (
          <ToggleGroup
            value={value()}
            onChange={(next) => {
              onChange(next)
              setValue(next)
            }}
            aria-label='Houses'
          >
            <ToggleGroup.Item value='a'>Alpha</ToggleGroup.Item>
            <ToggleGroup.Item value='b'>Beta</ToggleGroup.Item>
          </ToggleGroup>
        ))

        setValue('b')
        flush()
        expect(getByRole('button', { name: 'Beta' })).toHaveAttribute('aria-pressed', 'true')
        await userEvent.click(getByRole('button', { name: 'Alpha' }))
        expect(onChange).toHaveBeenLastCalledWith('a')
      },
      { scenario: 'toggle-group-controlled' }
    )

    expectNoDiagnostics(artifact)
  })

  test('items touch, with the radius on the outer corners only, and take the Button height', () => {
    const { getAllByRole, getByRole } = render(() => (
      <>
        <ToggleGroup aria-label='Houses' size='large'>
          <ToggleGroup.Item value='a'>One</ToggleGroup.Item>
          <ToggleGroup.Item value='b'>Two</ToggleGroup.Item>
          <ToggleGroup.Item value='c'>Three</ToggleGroup.Item>
        </ToggleGroup>
        <Button size='large'>Button</Button>
      </>
    ))
    const [first, middle, last] = getAllByRole('button')
      .slice(0, 3)
      .map((button) => ({
        button,
        style: getComputedStyle(button),
        rect: button.getBoundingClientRect()
      }))

    expect(first!.style.borderTopLeftRadius).not.toBe('0px')
    expect(first!.style.borderTopRightRadius).toBe('0px')
    expect(middle!.style.borderTopLeftRadius).toBe('0px')
    expect(middle!.style.borderTopRightRadius).toBe('0px')
    expect(last!.style.borderTopRightRadius).not.toBe('0px')
    expect(last!.style.borderTopLeftRadius).toBe('0px')
    /** An outline item overlaps its neighbour by a border, so their edges are one pixel apart. */
    expect(middle!.rect.left).toBe(first!.rect.right - 1)
    expect(first!.rect.height).toBe(
      getByRole('button', { name: 'Button' }).getBoundingClientRect().height
    )
  })

  test('an item can override the size of the group', () => {
    const { getByRole } = render(() => (
      <ToggleGroup aria-label='Houses' size='small'>
        <ToggleGroup.Item value='a'>Small</ToggleGroup.Item>
        <ToggleGroup.Item value='b' size='xlarge'>
          Extra large
        </ToggleGroup.Item>
      </ToggleGroup>
    ))
    const padding = (name: string) =>
      Number.parseFloat(getComputedStyle(getByRole('button', { name })).paddingTop)

    expect(padding('Extra large')).toBeGreaterThan(padding('Small'))
  })
})
