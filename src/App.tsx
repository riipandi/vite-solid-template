import { Title } from "@solidjs/meta";
import { paths, Router } from "./router";
import * as navigation from "./styles/elements/navigation.css.ts";
import "@fontsource-variable/geom";
import "@fontsource-variable/jetbrains-mono";

import "./styles/global.css.ts";
import "./styles/token.css.ts";

export default function App() {
  return (
    <Router>
      {(props) => (
        <>
          <Title>Solid App</Title>
          <nav class={navigation.nav} aria-label="Main navigation">
            <a class={navigation.brand} href={paths()}>
              Solid App
            </a>
            <div class={navigation.links}>
              <a class={navigation.link} href={paths()}>
                Home
              </a>
              <a class={navigation.link} href={paths.users()}>
                Users
              </a>
            </div>
          </nav>
          {props.children}
        </>
      )}
    </Router>
  );
}
