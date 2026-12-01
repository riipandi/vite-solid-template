import { createSignal } from "solid-js";

export default function Counter(props: { class?: string }) {
  const [count, setCount] = createSignal(0);
  return (
    <button class={props.class} onClick={() => setCount(count() + 1)} type="button">
      Clicks: {count()}
    </button>
  );
}
