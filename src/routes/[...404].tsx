import { Title } from "@solidjs/meta";
import type { RouteDefinition } from "@solidjs/router";
import { httpStatus } from "@solidjs/web";
import { paths } from "../router";
import * as styles from "../styles/pages/error.css.ts";

// The catch-all route. httpStatus() is a no-op in the browser and takes
// effect when SSR is enabled; it runs in preload so the status code is set
// before the response head flushes.
export const route = {
  preload: () => httpStatus(404),
} satisfies RouteDefinition;

export default function NotFound() {
  return (
    <main class={styles.page}>
      <Title>Not Found - Solid App</Title>
      <section class={styles.content}>
        <p class={styles.status}>404</p>
        <h1 class={styles.title}>Page Not Found</h1>
        <p class={styles.description}>
          Visit{" "}
          <a
            class={styles.docsLink}
            href="https://docs.solidjs.com"
            target="_blank"
            rel="noreferrer"
          >
            docs.solidjs.com
          </a>{" "}
          to learn how to build Solid apps.
        </p>
        <a class={styles.homeLink} href={paths()}>
          Back to home
        </a>
      </section>
    </main>
  );
}
