import { createVar } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { colors } from '#/styles/colors.css.ts'
import { radius, stroke, unit, zIndex } from '#/styles/tokens.css.ts'

/**
 * Toggle group styles: the items are Buttons joined edge to edge, with the
 * group's corner radius on the outer corners only. An outline item overlaps its
 * neighbour by the width of its border, so two borders read as one; a solid or
 * ghost item has a hairline between it and the previous item. The pressed item
 * rises above its neighbours so its fill and its ring are not clipped. Items
 * may shrink, so a group wider than its container wraps the labels instead of
 * pushing the page sideways.
 */

const groupRadius = createVar()

export const root = recipe({
  base: { display: 'inline-flex', maxWidth: '100%', verticalAlign: 'top' },
  variants: {
    orientation: {
      horizontal: { flexDirection: 'row' },
      vertical: { flexDirection: 'column', alignItems: 'stretch' }
    },
    size: {
      small: { vars: { [groupRadius]: radius.small } },
      medium: { vars: { [groupRadius]: radius.medium } },
      large: { vars: { [groupRadius]: radius.medium } },
      xlarge: { vars: { [groupRadius]: radius.medium } }
    }
  },
  defaultVariants: { orientation: 'horizontal', size: 'medium' }
})

export const item = recipe({
  base: {
    selectors: {
      [`${root.classNames.base} > &`]: { borderRadius: 0 },
      '&[data-pressed], &:focus-visible': { zIndex: zIndex.relative }
    }
  },
  variants: {
    orientation: {
      horizontal: {
        selectors: {
          [`${root.classNames.base} > &:first-child`]: {
            borderStartStartRadius: groupRadius,
            borderEndStartRadius: groupRadius
          },
          [`${root.classNames.base} > &:last-child`]: {
            borderStartEndRadius: groupRadius,
            borderEndEndRadius: groupRadius
          }
        }
      },
      vertical: {
        selectors: {
          [`${root.classNames.base} > &:first-child`]: {
            borderStartStartRadius: groupRadius,
            borderStartEndRadius: groupRadius
          },
          [`${root.classNames.base} > &:last-child`]: {
            borderEndStartRadius: groupRadius,
            borderEndEndRadius: groupRadius
          }
        }
      }
    },
    /** `outline` overlaps the neighbour's border; the others draw a hairline. */
    variant: {
      outline: {},
      joined: {
        selectors: {
          '&:not(:first-child)::before': {
            content: '""',
            position: 'absolute',
            backgroundColor: colors.border.neutralFaded
          }
        }
      }
    }
  },
  compoundVariants: [
    {
      variants: { orientation: 'horizontal', variant: 'outline' },
      style: {
        selectors: { '&:not(:first-child)': { marginInlineStart: `calc(${stroke.thin} * -1)` } }
      }
    },
    {
      variants: { orientation: 'vertical', variant: 'outline' },
      style: {
        selectors: { '&:not(:first-child)': { marginBlockStart: `calc(${stroke.thin} * -1)` } }
      }
    },
    {
      variants: { orientation: 'horizontal', variant: 'joined' },
      style: {
        selectors: {
          '&:not(:first-child)::before': {
            insetBlock: unit.x1,
            insetInlineStart: `calc(${stroke.thin} / -2)`,
            width: stroke.thin
          }
        }
      }
    },
    {
      variants: { orientation: 'vertical', variant: 'joined' },
      style: {
        selectors: {
          '&:not(:first-child)::before': {
            insetInline: unit.x1,
            insetBlockStart: `calc(${stroke.thin} / -2)`,
            height: stroke.thin
          }
        }
      }
    }
  ],
  defaultVariants: { orientation: 'horizontal', variant: 'outline' }
})
