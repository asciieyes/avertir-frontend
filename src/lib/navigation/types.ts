import { PAGE_NAMES } from './constants'

export type PageName = (typeof PAGE_NAMES)[keyof typeof PAGE_NAMES]
