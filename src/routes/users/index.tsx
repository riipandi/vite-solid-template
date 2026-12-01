import { Title } from "@solidjs/meta";
import { For } from "solid-js";
import users from "../../fixtures/users.json";
import { paths } from "../../router";
import * as styles from "../../styles/pages/user.css.ts";

// The layout's index page: what /users itself renders inside users.tsx.
// Without an index, /users would fall through to the [...404] catch-all.
export default function UsersIndex() {
  return (
    <section>
      <Title>Users - Solid App</Title>
      <ul class={styles.list}>
        <For each={Object.entries(users)}>
          {([id, user]) => (
            <li>
              <a class={styles.userLink} href={paths.users(Number(id))}>
                {user.name}
              </a>
            </li>
          )}
        </For>
      </ul>
    </section>
  );
}
