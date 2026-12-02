import { Title } from '@solidjs/meta'
import { Text } from '#/components/extra/text/index.ts'
import { View } from '#/components/extra/view/index.ts'
import { ThemeProvider, ThemeToggle } from '#/components/theme'
import * as demo from '#/styles/demo.css.ts'
import { paths, Router } from './router'
import './styles/global.css.ts'

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        {(props) => (
          <>
            <Title>Solid App</Title>
            <header class={demo.header}>
              <View
                class={demo.container}
                direction='row'
                align='center'
                justify='space-between'
                paddingBlock={3}
              >
                <Text as='a' variant='label.medium' class={demo.brand} href={paths()}>
                  Solid App
                </Text>
                <View as='nav' aria-label='Main' direction='row' align='center' gap={4}>
                  <Text as='a' variant='label.small' class={demo.link} href={paths()}>
                    Home
                  </Text>
                  <Text as='a' variant='label.small' class={demo.link} href={paths.users()}>
                    Users
                  </Text>
                  <ThemeToggle />
                </View>
              </View>
            </header>
            {props.children}
          </>
        )}
      </Router>
    </ThemeProvider>
  )
}
