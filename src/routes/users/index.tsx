import { Title } from '@solidjs/meta'
import { For } from 'solid-js'
import { Text } from '#/components/extra/text/index.ts'
import { View } from '#/components/extra/view/index.ts'
import users from '#/fixtures/users.json'
import { paths } from '#/router'
import * as demo from '#/styles/demo.css.ts'

/**
 * The layout's index page: what /users itself renders inside users.tsx.
 * Without an index, /users would fall through to the [...404] catch-all.
 */
export default function UsersIndex() {
  return (
    <View as='ul' gap={3}>
      <Title>Users - Solid App</Title>
      <For each={Object.entries(users)}>
        {([id, user]) => (
          <li>
            <Text
              as='a'
              variant='paragraph.medium'
              class={demo.link}
              href={paths.users(Number(id))}
            >
              {user.name}
            </Text>
          </li>
        )}
      </For>
    </View>
  )
}
