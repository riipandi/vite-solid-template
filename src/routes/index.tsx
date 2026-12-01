import logo from '/images/logo.svg'
import { Title } from '@solidjs/meta'
import Counter from '#/components/Counter'
import * as styles from '#/styles/pages/home.css.ts'

export default function Home() {
  return (
    <main class={styles.page}>
      <Title>Home - Solid App</Title>
      <section class={styles.hero}>
        <div class={styles.content}>
          <h1 class={styles.title}>Hello Solid!</h1>
          <p class={styles.description}>
            Edit <code class={styles.code}>src/routes/index.tsx</code> and save to reload.
          </p>
          <div class={styles.actions}>
            <a
              class={styles.learnLink}
              href='https://v2.solidjs.com/'
              target='_blank'
              rel='noopener noreferrer'
            >
              Learn Solid
            </a>
            <Counter class={styles.counterButton} />
          </div>
        </div>
        <div class={styles.artwork}>
          <img src={logo} class={styles.logo} alt='Solid logo' />
        </div>
      </section>
    </main>
  )
}
