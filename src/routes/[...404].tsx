import { Title } from '@solidjs/meta'
import type { RouteDefinition } from '@solidjs/router'
import { httpStatus } from '@solidjs/web'
import { Button } from '#/components/core/button'
import { Text } from '#/components/extra/text/index.ts'
import { View } from '#/components/extra/view/index.ts'
import { paths } from '#/router'
import * as demo from '#/styles/demo.css.ts'

/**
 * The catch-all route. httpStatus() is a no-op in the browser and takes
 * effect when SSR is enabled; it runs in preload so the status code is set
 * before the response head flushes.
 */
export const route = {
  preload: () => httpStatus(404)
} satisfies RouteDefinition

export default function NotFound() {
  return (
    <View as='main' class={demo.container} gap={6} paddingBlock={10} align='start'>
      <Title>Not Found - Solid App</Title>
      <View gap={2}>
        <Text as='p' variant='label.small' color='neutralFaded' numeric>
          404
        </Text>
        <Text variant='title.h3' as='h1'>
          Page not found
        </Text>
        <Text as='p' variant='paragraph.medium' color='neutralFaded'>
          The page you are looking for does not exist.
        </Text>
      </View>
      <Button href={paths()} variant='outline'>
        Back to home
      </Button>
    </View>
  )
}
