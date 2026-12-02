import { createSignal } from 'solid-js'
import { Button } from '#/components/core/button'

export default function Counter(props: { class?: string }) {
  const [count, setCount] = createSignal(0)
  const handleClick = () => setCount(count() + 1)

  return (
    <Button class={props.class} onClick={handleClick} variant='solid' color='primary'>
      Clicks: {count()}
    </Button>
  )
}
