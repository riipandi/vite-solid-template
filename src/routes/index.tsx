import logo from '/images/logo.svg'
import { Title } from '@solidjs/meta'
import { Button } from '#/components/core/button'
import Counter from '#/components/Counter'
import { Text } from '#/components/extra/text/index.ts'
import { View } from '#/components/extra/view/index.ts'
import * as demo from '#/styles/demo.css.ts'

export default function Home() {
  return (
    <View as='main' class={demo.container} gap={6} paddingBlock={10}>
      <Title>Home - Solid App</Title>
      <img src={logo} class={demo.logo} alt='Solid logo' />
      <View gap={2}>
        <Text variant={{ small: 'title.h3', medium: 'title.h1' }} as='h1' wrap='balance'>
          Hello Solid
        </Text>
        <Text as='p' variant='paragraph.medium' color='neutralFaded'>
          Edit <code>src/routes/index.tsx</code> and save to reload.
        </Text>
      </View>
      <View direction='row' align='center' gap={3}>
        <Counter />
        <Button href='https://v2.solidjs.com/' target='_blank' rel='noreferrer' variant='outline'>
          Solid docs
        </Button>
      </View>
    </View>
  )
}
