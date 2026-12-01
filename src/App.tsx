import '@fontsource-variable/geom'
import '@fontsource-variable/jetbrains-mono'
import { Title } from '@solidjs/meta'
import * as navigation from '#/styles/elements/navigation.css.ts'
import { paths, Router } from './router'
import './styles/global.css.ts'

export default function App() {
  return (
    <Router>
      {(props) => (
        <>
          <Title>Solid App</Title>
          <nav class={navigation.nav} aria-label='Main navigation'>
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
  )
}
