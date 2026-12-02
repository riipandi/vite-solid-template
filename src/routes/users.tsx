import type { ParentProps } from 'solid-js'
import { Text } from '#/components/extra/text/index.ts'
import { View } from '#/components/extra/view/index.ts'
import * as demo from '#/styles/demo.css.ts'

/**
 * A layout route: pairing users.tsx with the users/ directory nests every
 * page inside it under this component.
 */
export default function UsersLayout(props: ParentProps) {
  return (
    <View as='main' class={demo.container} gap={6} paddingBlock={10}>
      <Text variant='title.h3' as='h1'>
        Users
      </Text>
      {props.children}
    </View>
  )
}
