import { createSignal } from 'solid-js'
import { Button } from '#/components/core/button'

export default function Counter(props: { class?: string }) {
  const [count, setCount] = createSignal(0)
  return (
    <Button class={props.class} onClick={() => setCount(count() + 1)} variant='outline'>
      Clicks: {count()}
    </Button>
  )
}
