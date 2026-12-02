import { styleVariants } from '@vanilla-extract/css'
import { unit } from '#/styles/tokens.css.ts'

/** The checkboxes of a group, stacked or in a row. */
export const groupItems = styleVariants({
  column: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: unit.x2 },
  row: { display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: unit.x4 }
})
