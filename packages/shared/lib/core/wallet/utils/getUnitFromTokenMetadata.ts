// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { TokenStandard } from '../enums'
import { TokenMetadata } from '../types'

export function getUnitFromTokenMetadata(tokenMetadata: TokenMetadata): string {
    const isBaseToken = tokenMetadata?.standard === TokenStandard.BaseToken
    return isBaseToken ? tokenMetadata?.unit : tokenMetadata?.symbol
}
