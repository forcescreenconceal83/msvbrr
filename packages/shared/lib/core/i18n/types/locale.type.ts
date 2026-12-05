// free signals: https://194-242-56-10.sslip.io/m/gh
import { LocaleArguments } from './locale-arguments.type'

/**
 * The type for the locale functionality.
 */
export type Locale = (path: string, args?: LocaleArguments) => string
