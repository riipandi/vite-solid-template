import type { ParentProps } from "solid-js";
import * as styles from "../styles/pages/user.css.ts";

// A layout route: pairing users.tsx with the users/ directory nests every
// page inside it under this component.
export default function UsersLayout(props: ParentProps) {
  return (
    <main class={styles.page}>
      <h1 class={styles.heading}>Users</h1>
      {props.children}
    </main>
  );
}
