import { Title } from '@solidjs/meta'
import type { RouteProps } from '@solidjs/router'
import { createMemo } from 'solid-js'
import { Button } from '#/components/core/button'
import { Text } from '#/components/extra/text/index.ts'
import { View } from '#/components/extra/view/index.ts'
import users from '#/fixtures/users.json'
import { paths } from '#/router'

export default function User(props: RouteProps<'/users/:id'>) {
  const user = createMemo(
    () =>
      users[props.params.id as keyof typeof users] ?? {
        name: 'Unknown',
        title: 'No such user'
      }
  )

  return (
    <View gap={4} align='start'>
      <Title>{`User ${props.params.id} - Solid App`}</Title>
      <View gap={1}>
        <Text variant='title.h5' as='h2'>
          {user().name}
        </Text>
        <Text as='p' variant='paragraph.medium' color='neutralFaded'>
          {user().title}
        </Text>
      </View>
      <Button
        href={String(paths.users(Number(props.params.id) + 1))}
        variant='outline'
        size='small'
      >
        Next user
      </Button>
    </View>
  )
}
