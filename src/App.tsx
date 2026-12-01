import { Title } from '@solidjs/meta'
import { View } from '#/components/extra/view/index.ts'
import { ThemeProvider, ThemeToggle } from '#/components/theme'
import * as navigation from '#/styles/elements/navigation.css.ts'
import { paths, Router } from './router'
import './styles/global.css.ts'

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        {(props) => (
          <>
            <Title>Solid App</Title>
            <nav class={navigation.nav} aria-label='Main navigation'>
              <a class={navigation.brand} href={paths()}>
                Solid App
              </a>
              <View direction='row' align='center' gap={{ small: 2, medium: 4 }}>
                <View direction='row' align='center' gap={1}>
                  <a class={navigation.link} href={paths()}>
                    Home
                  </a>
                  <a class={navigation.link} href={paths.users()}>
                    Users
                  </a>
                </View>
                <ThemeToggle />
              </View>
            </nav>
            {props.children}
          </>
        )}
      </Router>
    </ThemeProvider>
  )
}
