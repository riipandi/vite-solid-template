import { Title } from "@solidjs/meta";
import type { RouteProps } from "@solidjs/router";
import { createMemo } from "solid-js";
import users from "../../fixtures/users.json";
import { paths } from "../../router";
import * as styles from "../../styles/pages/user.css.ts";

export default function User(props: RouteProps<"/users/:id">) {
  const user = createMemo(
    () =>
      users[props.params.id as keyof typeof users] ?? {
        name: "Unknown",
        title: "No such user",
      },
  );

  return (
    <section>
      <Title>{`User ${props.params.id} - Solid App`}</Title>
      <article class={styles.profile}>
        <div class={styles.userId}>{props.params.id}</div>
        <div>
          <h2 class={styles.name}>{user().name}</h2>
          <p class={styles.role}>{user().title}</p>
        </div>
      </article>
      <a class={styles.nextLink} href={paths.users(Number(props.params.id) + 1)}>
        Next user
      </a>
    </section>
  );
}
