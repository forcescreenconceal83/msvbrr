// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { RESERVED_TAG_KEYWORDS } from '../constants'

export function isReservedTagKeyword(tag: string): boolean {
    return RESERVED_TAG_KEYWORDS.includes(tag)
}
