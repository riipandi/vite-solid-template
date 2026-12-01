import { Title } from "@solidjs/meta";
import type { RouteProps } from "@solidjs/router";
import { createMemo } from "solid-js";
import users from "../../fixtures/users.json";
import { paths } from "../../router";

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
      <h2>{user().name}</h2>
      <p>{user().title}</p>
      <p>
        <a href={paths.users(Number(props.params.id) + 1)}>Next user</a>
      </p>
    </section>
  );
}
